// =============================================
// React Hooks for Cricket Data
// =============================================

import { useState, useEffect, useCallback, useRef } from 'react';
import * as api from '../services/api';
import * as mappers from '../services/mappers';
import {
  MatchSummaryResponse,
  MatchTimelineResponse,
  MatchLineupsResponse,
  Tournament,
  SportEvent,
  SportEventStatus,
  TimelineEvent,
} from '../services/types';

// === Generic fetch hook ===

interface UseApiState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

function useApi<T>(
  fetchFn: () => Promise<T>,
  deps: any[] = [],
): UseApiState<T> {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const result = await fetchFn();
      setData(result);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch data');
      console.warn('API Error:', err);
    } finally {
      setLoading(false);
    }
  }, deps);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return { data, loading, error, refetch: fetchData };
}

// =============================================
// Tournament Hooks
// =============================================

export function useTournaments() {
  return useApi(async () => {
    const response = await api.getTournaments();
    return response.tournaments || [];
  });
}

export function useTournamentInfo(tournamentId: string) {
  return useApi(
    () => api.getTournamentInfo(tournamentId),
    [tournamentId],
  );
}

export function useTournamentLeaders(tournamentId: string) {
  return useApi(
    () => api.getTournamentLeaders(tournamentId),
    [tournamentId],
  );
}

export function useTournamentStandings(tournamentId: string) {
  return useApi(
    () => api.getTournamentStandings(tournamentId),
    [tournamentId],
  );
}

// =============================================
// Schedule / Live Hooks
// =============================================

export function useTodaySchedule() {
  return useApi(async () => {
    const today = new Date().toISOString().split('T')[0];
    const response = await api.getScheduleForDate(today);
    return (response.sport_events || []).map(event =>
      mappers.mapSportEventToMatchCard(event),
    );
  });
}

export function useLiveMatches() {
  const [matches, setMatches] = useState<mappers.MatchCardData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const fetchLive = useCallback(async () => {
    try {
      const response = await api.getLiveSchedule();
      const mapped = (response.sport_events || []).map(event =>
        mappers.mapSportEventToMatchCard(event),
      );
      setMatches(mapped);
      setError(null);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchLive();
    // Poll every 30 seconds for live matches
    intervalRef.current = setInterval(fetchLive, 30000);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [fetchLive]);

  return { matches, loading, error, refetch: fetchLive };
}

export function useScheduleWithResults() {
  return useApi(async () => {
    const today = new Date().toISOString().split('T')[0];
    // Fetch both schedule and live data
    const [schedule, live] = await Promise.all([
      api.getScheduleForDate(today),
      api.getLiveSchedule().catch(() => ({ sport_events: [] } as any)),
    ]);

    const allEvents = [...(live.sport_events || []), ...(schedule.sport_events || [])];
    // Deduplicate by match ID
    const seen = new Set<string>();
    const unique = allEvents.filter(e => {
      if (seen.has(e.id)) return false;
      seen.add(e.id);
      return true;
    });

    return unique.map(event => mappers.mapSportEventToMatchCard(event));
  });
}

// =============================================
// Match Detail Hooks
// =============================================

export function useMatchSummary(matchId: string) {
  const { data, loading, error, refetch } = useApi(
    () => api.getMatchSummary(matchId),
    [matchId],
  );

  const matchCard = data ? mappers.mapSportEventToMatchCard(data.sport_event, data.sport_event_status) : null;
  const scorecard = data ? mappers.mapSummaryToScorecard(data) : [];

  return { data, matchCard, scorecard, loading, error, refetch };
}

export function useMatchTimeline(matchId: string) {
  const { data, loading, error, refetch } = useApi(
    () => api.getMatchTimeline(matchId),
    [matchId],
  );

  const wagonWheel = data ? mappers.mapTimelineToWagonWheel(data.timeline) : [];
  const pitchMap = data ? mappers.mapTimelineToPitchMap(data.timeline) : [];
  const overs = data ? mappers.mapTimelineToOvers(data.timeline) : [];

  return {
    data,
    timeline: data?.timeline || [],
    wagonWheel,
    pitchMap,
    overs,
    loading,
    error,
    refetch,
  };
}

export function useMatchLineups(matchId: string) {
  const { data, loading, error, refetch } = useApi(
    () => api.getMatchLineups(matchId),
    [matchId],
  );

  const playingXI = data ? mappers.mapLineupsToPlayingXI(data) : [];

  return { data, playingXI, loading, error, refetch };
}

// Live match polling hook — uses delta endpoint
export function useLiveMatchTimeline(matchId: string, isLive: boolean) {
  const [timeline, setTimeline] = useState<TimelineEvent[]>([]);
  const [matchCard, setMatchCard] = useState<mappers.MatchCardData | null>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // Initial full fetch
  useEffect(() => {
    if (!matchId) return;
    api.getMatchTimeline(matchId).then(data => {
      setTimeline(data.timeline || []);
      setMatchCard(
        mappers.mapSportEventToMatchCard(data.sport_event, data.sport_event_status),
      );
    }).catch(console.warn);
  }, [matchId]);

  // Poll delta every 15 seconds if live
  useEffect(() => {
    if (!isLive || !matchId) return;

    intervalRef.current = setInterval(async () => {
      try {
        const delta = await api.getMatchTimelineDelta(matchId);
        if (delta.timeline?.length > 0) {
          setTimeline(prev => {
            const existingIds = new Set(prev.map(e => e.id));
            const newEvents = delta.timeline.filter(e => !existingIds.has(e.id));
            return [...prev, ...newEvents];
          });
        }
        if (delta.sport_event_status) {
          setMatchCard(
            mappers.mapSportEventToMatchCard(delta.sport_event, delta.sport_event_status),
          );
        }
      } catch {
        // Silently handle delta errors
      }
    }, 15000);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [matchId, isLive]);

  const wagonWheel = mappers.mapTimelineToWagonWheel(timeline);
  const pitchMap = mappers.mapTimelineToPitchMap(timeline);
  const overs = mappers.mapTimelineToOvers(timeline);

  return { timeline, matchCard, wagonWheel, pitchMap, overs };
}

// =============================================
// Player Hooks
// =============================================

export function usePlayerProfile(playerId: string) {
  const { data, loading, error, refetch } = useApi(
    () => api.getPlayerProfile(playerId),
    [playerId],
  );

  const profile = data ? mappers.mapPlayerProfile(data) : null;

  return { data, profile, loading, error, refetch };
}

// =============================================
// Team Hooks
// =============================================

export function useTeamResults(teamId: string) {
  return useApi(
    () => api.getTeamResults(teamId),
    [teamId],
  );
}

export function useTeamSchedule(teamId: string) {
  return useApi(
    () => api.getTeamSchedule(teamId),
    [teamId],
  );
}

export function useHeadToHead(teamId1: string, teamId2: string) {
  return useApi(
    () => api.getTeamVersus(teamId1, teamId2),
    [teamId1, teamId2],
  );
}

// =============================================
// Search Hook (searches across tournaments)
// =============================================

export function useSearchTournaments(query: string) {
  const [results, setResults] = useState<Tournament[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!query || query.length < 2) {
      setResults([]);
      return;
    }

    setLoading(true);
    api.getTournaments()
      .then(response => {
        const filtered = (response.tournaments || []).filter(t =>
          t.name.toLowerCase().includes(query.toLowerCase()) ||
          t.category?.name?.toLowerCase().includes(query.toLowerCase()),
        );
        setResults(filtered);
      })
      .catch(() => setResults([]))
      .finally(() => setLoading(false));
  }, [query]);

  return { results, loading };
}

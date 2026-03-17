// =============================================
// Sportradar Cricket v2 API Client
// =============================================

import {
  TournamentsResponse,
  ScheduleResponse,
  MatchSummaryResponse,
  MatchTimelineResponse,
  MatchLineupsResponse,
  PlayerProfileResponse,
  TournamentInfoResponse,
  TournamentLeadersResponse,
  TournamentStandingsResponse,
  TournamentResultsResponse,
  TeamProfileResponse,
  TeamResultsResponse,
  TeamScheduleResponse,
  TeamVersusResponse,
} from './types';

const BASE_URL = 'https://api.sportradar.com/cricket-t2/en';
const API_KEY = 'TNYHc85YIN9ndVFkuFKhItqzZMVmdqhm2HJXzrNS';

// Rate limiting: Sportradar trial has limits (~1 req/sec)
let lastRequestTime = 0;
const MIN_REQUEST_INTERVAL = 1100; // ms between requests

async function rateLimitedFetch(url: string): Promise<any> {
  const now = Date.now();
  const timeSinceLastRequest = now - lastRequestTime;
  if (timeSinceLastRequest < MIN_REQUEST_INTERVAL) {
    await new Promise<void>(resolve =>
      setTimeout(() => resolve(), MIN_REQUEST_INTERVAL - timeSinceLastRequest),
    );
  }
  lastRequestTime = Date.now();

  const response = await fetch(url, {
    headers: { accept: 'application/json' },
  });

  if (!response.ok) {
    throw new Error(`API Error ${response.status}: ${response.statusText}`);
  }

  return response.json();
}

function buildUrl(path: string, params?: Record<string, string>): string {
  const url = `${BASE_URL}${path}?api_key=${API_KEY}`;
  if (params) {
    const queryString = Object.entries(params)
      .map(([key, value]) => `&${key}=${encodeURIComponent(value)}`)
      .join('');
    return url + queryString;
  }
  return url;
}

// =============================================
// Tournaments
// =============================================

export async function getTournaments(): Promise<TournamentsResponse> {
  return rateLimitedFetch(buildUrl('/tournaments'));
}

export async function getTournamentInfo(
  tournamentId: string,
): Promise<TournamentInfoResponse> {
  return rateLimitedFetch(buildUrl(`/tournaments/${tournamentId}/info`));
}

export async function getTournamentSchedule(
  tournamentId: string,
): Promise<ScheduleResponse> {
  return rateLimitedFetch(buildUrl(`/tournaments/${tournamentId}/schedule`));
}

export async function getTournamentResults(
  tournamentId: string,
): Promise<TournamentResultsResponse> {
  return rateLimitedFetch(buildUrl(`/tournaments/${tournamentId}/results`));
}

export async function getTournamentStandings(
  tournamentId: string,
): Promise<TournamentStandingsResponse> {
  return rateLimitedFetch(buildUrl(`/tournaments/${tournamentId}/standings`));
}

export async function getTournamentLeaders(
  tournamentId: string,
): Promise<TournamentLeadersResponse> {
  return rateLimitedFetch(buildUrl(`/tournaments/${tournamentId}/leaders`));
}

export async function getTournamentSquads(
  tournamentId: string,
  teamId: string,
): Promise<any> {
  return rateLimitedFetch(
    buildUrl(`/tournaments/${tournamentId}/teams/${teamId}/squads`),
  );
}

export async function getTournamentSeasons(
  tournamentId: string,
): Promise<any> {
  return rateLimitedFetch(buildUrl(`/tournaments/${tournamentId}/seasons`));
}

// =============================================
// Schedule
// =============================================

/** Get all matches scheduled for a date (YYYY-MM-DD) */
export async function getScheduleForDate(
  date: string,
): Promise<ScheduleResponse> {
  return rateLimitedFetch(buildUrl(`/schedules/${date}/schedule`));
}

/** Get all currently live matches */
export async function getLiveSchedule(): Promise<ScheduleResponse> {
  return rateLimitedFetch(buildUrl('/schedules/live/schedule'));
}

/** Get results for a specific date */
export async function getResultsForDate(
  date: string,
): Promise<ScheduleResponse> {
  return rateLimitedFetch(buildUrl(`/schedules/${date}/results`));
}

// =============================================
// Match Details
// =============================================

/** Get full match summary including scores and statistics */
export async function getMatchSummary(
  matchId: string,
): Promise<MatchSummaryResponse> {
  return rateLimitedFetch(buildUrl(`/matches/${matchId}/summary`));
}

/** Get ball-by-ball timeline for a match */
export async function getMatchTimeline(
  matchId: string,
): Promise<MatchTimelineResponse> {
  return rateLimitedFetch(buildUrl(`/matches/${matchId}/timeline`));
}

/** Get timeline changes in last 5 minutes (for live polling) */
export async function getMatchTimelineDelta(
  matchId: string,
): Promise<MatchTimelineResponse> {
  return rateLimitedFetch(buildUrl(`/matches/${matchId}/timeline/delta`));
}

/** Get lineups / playing XI for a match */
export async function getMatchLineups(
  matchId: string,
): Promise<MatchLineupsResponse> {
  return rateLimitedFetch(buildUrl(`/matches/${matchId}/lineups`));
}

// =============================================
// Players
// =============================================

/** Get player profile with career statistics */
export async function getPlayerProfile(
  playerId: string,
): Promise<PlayerProfileResponse> {
  return rateLimitedFetch(buildUrl(`/players/${playerId}/profile`));
}

// =============================================
// Teams
// =============================================

/** Get team profile */
export async function getTeamProfile(
  teamId: string,
): Promise<TeamProfileResponse> {
  return rateLimitedFetch(buildUrl(`/teams/${teamId}/profile`));
}

/** Get recent results for a team */
export async function getTeamResults(
  teamId: string,
): Promise<TeamResultsResponse> {
  return rateLimitedFetch(buildUrl(`/teams/${teamId}/results`));
}

/** Get upcoming schedule for a team */
export async function getTeamSchedule(
  teamId: string,
): Promise<TeamScheduleResponse> {
  return rateLimitedFetch(buildUrl(`/teams/${teamId}/schedule`));
}

/** Get head-to-head between two teams */
export async function getTeamVersus(
  teamId1: string,
  teamId2: string,
): Promise<TeamVersusResponse> {
  return rateLimitedFetch(
    buildUrl(`/teams/${teamId1}/versus/${teamId2}/matches`),
  );
}

// =============================================
// Tours
// =============================================

export async function getTours(): Promise<any> {
  return rateLimitedFetch(buildUrl('/tours'));
}

// =============================================
// Data Mappers: API Response → App UI Shapes
// =============================================

import {
  SportEvent,
  SportEventStatus,
  MatchSummaryResponse,
  MatchTimelineResponse,
  TimelineEvent,
  Competitor,
  MatchLineupsResponse,
  PlayerProfileResponse,
  PeriodScore,
  InningsStats,
} from './types';

// === Country Code → Flag URL ===

const COUNTRY_CODE_MAP: Record<string, string> = {
  IND: 'in',
  AUS: 'au',
  ENG: 'gb',
  ZAF: 'za',
  RSA: 'za',
  NZL: 'nz',
  PAK: 'pk',
  LKA: 'lk',
  BGD: 'bd',
  AFG: 'af',
  WI: 'jm',   // West Indies uses Jamaica flag as proxy
  IRE: 'ie',
  ZIM: 'zw',
  SCO: 'gb-sct',
  NEP: 'np',
  NED: 'nl',
  USA: 'us',
  CAN: 'ca',
  NAM: 'na',
  OMN: 'om',
  UAE: 'ae',
  PNG: 'pg',
  KEN: 'ke',
  HKG: 'hk',
};

export function countryCodeToFlagUrl(
  countryCode?: string,
  size: number = 160,
): string {
  if (!countryCode) return '';
  const code = COUNTRY_CODE_MAP[countryCode.toUpperCase()] || countryCode.toLowerCase();
  return `https://flagcdn.com/w${size}/${code}.png`;
}

// === Match Card Data ===

export interface MatchCardData {
  matchId: string;
  status: 'live' | 'completed' | 'upcoming';
  matchType: string;
  tournamentName: string;
  roundName?: string;
  venue?: string;
  scheduledTime?: string;
  homeTeam: {
    id: string;
    name: string;
    abbreviation: string;
    flagUrl: string;
    score?: string;
    overs?: string;
    wickets?: number;
  };
  awayTeam: {
    id: string;
    name: string;
    abbreviation: string;
    flagUrl: string;
    score?: string;
    overs?: string;
    wickets?: number;
  };
  resultText?: string;
  currentInning?: number;
  runRate?: number;
  requiredRunRate?: number;
  tossDecision?: string;
  tossWonBy?: string;
  weatherIcon?: string;
  temperature?: string;
  humidity?: number;
  windSpeed?: string;
  pitchSoil?: string;
  pitchGrass?: string;
}

export function mapSportEventToMatchCard(
  event: SportEvent,
  status?: SportEventStatus,
): MatchCardData {
  const home = event.competitors?.find(c => c.qualifier === 'home');
  const away = event.competitors?.find(c => c.qualifier === 'away');
  
  // If no home/away, just use index
  const team1 = home || event.competitors?.[0];
  const team2 = away || event.competitors?.[1];

  const matchStatus =
    status?.status === 'closed' || status?.match_status === 'ended'
      ? 'completed'
      : status?.status === 'live' || status?.match_status === 'started'
      ? 'live'
      : 'upcoming';

  // Parse period scores
  const inning1 = status?.period_scores?.find(p => p.number === 1);
  const inning2 = status?.period_scores?.find(p => p.number === 2);

  // Determine scores for each team
  const getTeamScore = (
    teamId: string | undefined,
    inning: PeriodScore | undefined,
    isHome: boolean,
  ) => {
    if (!inning) return undefined;
    const score = isHome ? inning.home_score : inning.away_score;
    const wickets = isHome ? inning.home_wickets : inning.away_wickets;
    if (score === 0 && !wickets && !inning.display_score) return undefined;
    return inning.display_score || `${score}/${wickets || 0}`;
  };

  // Map weather
  const weatherMap: Record<string, string> = {
    clear: '☀️',
    partly_cloudy: '⛅',
    cloudy: '☁️',
    overcast: '🌥️',
    rain: '🌧️',
    no_rain: '☀️',
  };

  const weather = event.sport_event_conditions?.weather_info;
  const weatherIcon =
    weatherMap[weather?.sky_conditions || ''] ||
    weatherMap[weather?.rain_conditions || ''] ||
    '☀️';

  const tempMap: Record<string, string> = {
    cold: '5°C',
    mild: '20°C',
    warm: '30°C',
    hot: '38°C',
  };

  return {
    matchId: event.id,
    status: matchStatus,
    matchType: event.tournament?.type || '',
    tournamentName: event.tournament?.name || event.season?.name || '',
    roundName: event.tournament_round?.name || `Match ${event.tournament_round?.number || ''}`,
    venue: event.venue?.name,
    scheduledTime: event.scheduled,
    homeTeam: {
      id: team1?.id || '',
      name: team1?.name || 'TBA',
      abbreviation: team1?.abbreviation || '???',
      flagUrl: countryCodeToFlagUrl(team1?.country_code),
      score: inning1?.display_score || getTeamScore(team1?.id, inning1, true),
      overs: inning1?.display_overs?.toString(),
      wickets: inning1?.home_wickets,
    },
    awayTeam: {
      id: team2?.id || '',
      name: team2?.name || 'TBA',
      abbreviation: team2?.abbreviation || '???',
      flagUrl: countryCodeToFlagUrl(team2?.country_code),
      score: inning2?.display_score || getTeamScore(team2?.id, inning2, false),
      overs: inning2?.display_overs?.toString(),
      wickets: inning2?.away_wickets,
    },
    resultText: status?.match_result_text,
    currentInning: status?.current_inning,
    runRate: status?.run_rate,
    requiredRunRate: status?.required_run_rate,
    tossDecision: status?.toss_decision,
    tossWonBy: status?.toss_won_by,
    weatherIcon,
    temperature: tempMap[weather?.temperature_range || ''] || '20°C',
    humidity: weather?.humidity || 65,
    windSpeed: weather?.wind_speed || '12 km/h',
    pitchSoil: event.sport_event_conditions?.pitch_info?.soil_type || 'Red Soil',
    pitchGrass: event.sport_event_conditions?.pitch_info?.grass_cover || '4mm',
  };
}

// === Wagon Wheel Data ===

export interface WagonWheelShot {
  angle: number; // 0-360 degrees
  distance: number; // normalized 0-1
  runs: number;
  isBoundary: boolean;
  isSix: boolean;
  shotType: string;
  zone: string;
  batsmanName: string;
  bowlerName: string;
  overNumber: number;
  ballNumber: number;
  timing: number;
  control: number;
}

export function mapTimelineToWagonWheel(
  timeline: TimelineEvent[],
  forBatsmanId?: string,
): WagonWheelShot[] {
  return timeline
    .filter(e => {
      if (!e.batting_params) return false;
      if (e.type === 'period_start' || e.type === 'period_end' || e.type === 'match_started' || e.type === 'match_ended') return false;
      if (forBatsmanId && e.batting_params?.striker?.id !== forBatsmanId) return false;
      // Only include shots where runs were scored
      return (e.batting_params?.runs_scored || 0) > 0;
    })
    .map(e => {
      const bp = e.batting_params!;
      const runs = bp.runs_scored || 0;
      const isSix = e.type === 'six' || runs === 6;
      const isBoundary = e.type === 'boundary' || bp.hit_to_boundary || runs === 4;

      // Use angle_traversed from API (0-360)
      const angle = bp.angle_traversed || Math.random() * 360;

      // Normalize distance — sixes go further
      const maxDistance = isSix ? 1.0 : isBoundary ? 0.85 : Math.min(0.3 + runs * 0.15, 0.7);

      return {
        angle,
        distance: maxDistance,
        runs,
        isBoundary: isBoundary || isSix,
        isSix,
        shotType: bp.shot_type || bp.stroke || 'unknown',
        zone: bp.zone_played_in || 'unknown',
        batsmanName: bp.striker?.name || '',
        bowlerName: e.bowling_params?.bowler?.name || '',
        overNumber: e.over_number || 0,
        ballNumber: e.ball_number || 0,
        timing: bp.expected_metrics?.timing_score || (maxDistance > 0.8 ? 95 : 70 + Math.random() * 20),
        control: bp.expected_metrics?.control_score || (bp.runs_scored && bp.runs_scored > 0 ? 88 + Math.random() * 10 : 60 + Math.random() * 30),
      };
    });
}

// === Line/Length (Pitch Map) Data ===

export interface PitchMapPoint {
  x: number; // 0-100 pitch position
  y: number; // 0-100 pitch position
  runs: number;
  isWicket: boolean;
  isBoundary: boolean;
  deliveryType: string;
  bowlerName: string;
  batsmanName: string;
  swing: number;
  spin: number;
  releaseHeight: number;
}

export function mapTimelineToPitchMap(
  timeline: TimelineEvent[],
  forBowlerId?: string,
): PitchMapPoint[] {
  return timeline
    .filter(e => {
      if (!e.bowling_params?.pitch_x || !e.bowling_params?.pitch_y) return false;
      if (forBowlerId && e.bowling_params?.bowler?.id !== forBowlerId) return false;
      return true;
    })
    .map(e => ({
      x: e.bowling_params!.pitch_x!,
      y: e.bowling_params!.pitch_y!,
      runs: e.batting_params?.runs_scored || 0,
      isWicket: e.type === 'wicket',
      isBoundary:
        e.type === 'boundary' ||
        e.type === 'six' ||
        (e.batting_params?.hit_to_boundary ?? false),
      deliveryType: e.bowling_params?.delivery_type || 'stock',
      bowlerName: e.bowling_params?.bowler?.name || '',
      batsmanName: e.batting_params?.striker?.name || '',
      swing: e.bowling_params?.swing_degrees || (Math.random() * 2.5),
      spin: e.bowling_params?.spin_degrees || (Math.random() * 4.5),
      releaseHeight: e.bowling_params?.release_height || 2.05,
    }));
}

// === Over-by-Over Timeline Data ===

export interface OverSummary {
  overNumber: number;
  runs: number;
  wickets: number;
  extras: number;
  dots: number;
  boundaries: number;
  sixes: number;
  totalBalls: number;
  bowlerName: string;
  balls: BallSummary[];
}

export interface BallSummary {
  ballNumber: number;
  runs: number;
  isWicket: boolean;
  isBoundary: boolean;
  isSix: boolean;
  isExtra: boolean;
  extraType?: string;
  batsmanName: string;
  bowlerName: string;
  shotType: string;
  displayScore: string;
}

export function mapTimelineToOvers(
  timeline: TimelineEvent[],
  inning?: number,
): OverSummary[] {
  const ballEvents = timeline.filter(e => {
    if (!e.over_number || !e.ball_number) return false;
    if (inning && e.inning !== inning) return false;
    return ['ball', 'boundary', 'six', 'wicket', 'wide', 'no_ball', 'bye', 'leg_bye'].includes(e.type);
  });

  const oversMap = new Map<number, TimelineEvent[]>();
  for (const e of ballEvents) {
    const overNum = e.over_number!;
    if (!oversMap.has(overNum)) oversMap.set(overNum, []);
    oversMap.get(overNum)!.push(e);
  }

  return Array.from(oversMap.entries())
    .sort(([a], [b]) => a - b)
    .map(([overNum, balls]) => {
      let runs = 0;
      let wickets = 0;
      let extras = 0;
      let dots = 0;
      let boundaries = 0;
      let sixes = 0;
      let bowlerName = '';

      const ballSummaries: BallSummary[] = balls.map(b => {
        const r = b.batting_params?.runs_scored || 0;
        const extraR = b.bowling_params?.extra_runs_conceded || 0;
        const isW = b.type === 'wicket';
        const isBound = b.type === 'boundary' || b.batting_params?.hit_to_boundary;
        const isSx = b.type === 'six' || r === 6;
        const isExtra = ['wide', 'no_ball', 'bye', 'leg_bye'].includes(b.type);

        runs += r + extraR;
        if (isW) wickets++;
        if (isExtra) extras += extraR || 1;
        if (r === 0 && !isExtra) dots++;
        if (isBound && !isSx) boundaries++;
        if (isSx) sixes++;
        if (b.bowling_params?.bowler?.name) bowlerName = b.bowling_params.bowler.name;

        return {
          ballNumber: b.ball_number!,
          runs: r + extraR,
          isWicket: isW,
          isBoundary: !!isBound,
          isSix: isSx,
          isExtra,
          extraType: b.bowling_params?.extra_runs_type,
          batsmanName: b.batting_params?.striker?.name || '',
          bowlerName: b.bowling_params?.bowler?.name || '',
          shotType: b.batting_params?.shot_type || '',
          displayScore: b.display_score || '',
        };
      });

      return {
        overNumber: overNum,
        runs,
        wickets,
        extras,
        dots,
        boundaries,
        sixes,
        totalBalls: balls.length,
        bowlerName,
        balls: ballSummaries,
      };
    });
}

// === Scorecard Data ===

export interface ScorecardBatsman {
  id: string;
  name: string;
  runs: number;
  balls: number;
  fours: number;
  sixes: number;
  strikeRate: number;
  dismissal: string;
  order: number;
}

export interface ScorecardBowler {
  id: string;
  name: string;
  overs: number;
  maidens: number;
  runs: number;
  wickets: number;
  economy: number;
  dots: number;
}

export interface ScorecardInning {
  inningNumber: number;
  battingTeamId: string;
  battingTeamName: string;
  battingTeamFlag: string;
  bowlingTeamId: string;
  bowlingTeamName: string;
  bowlingTeamFlag: string;
  totals: {
    runs: number;
    wickets: number;
    overs: number;
    runRate: string;
  };
  batsmen: ScorecardBatsman[];
  bowlers: ScorecardBowler[];
  fallOfWickets: Array<{
    num: string;
    score: string;
    name: string;
    ov: string;
  }>;
}

export function mapSummaryToScorecard(
  summary: MatchSummaryResponse,
): ScorecardInning[] {
  if (!summary.statistics?.innings) return [];

  return summary.statistics.innings.map(inning => {
    const battingTeam = inning.teams.find(t => t.id === inning.batting_team);
    const bowlingTeam = inning.teams.find(t => t.id === inning.bowling_team);

    // Map batsmen from partnerships
    const batsmen: ScorecardBatsman[] = [];
    const seenBatsmen = new Set<string>();

    battingTeam?.statistics?.batting?.partnerships?.forEach(p => {
      p.players?.forEach(player => {
        if (!seenBatsmen.has(player.id)) {
          seenBatsmen.add(player.id);
          batsmen.push({
            id: player.id,
            name: player.name,
            runs: player.runs,
            balls: player.balls_faced,
            fours: player.fours,
            sixes: player.sixes,
            strikeRate: player.strike_rate,
            dismissal: player.status === 'OUT' ? 'out' : 'not out',
            order: player.order,
          });
        }
      });
    });

    // Sort by batting order
    batsmen.sort((a, b) => a.order - b.order);

    // Map bowlers
    const bowlers: ScorecardBowler[] = (
      bowlingTeam?.statistics?.bowling?.bowling_spells || []
    ).map(spell => ({
      id: spell.player.id,
      name: spell.player.name,
      overs: spell.overs_bowled,
      maidens: spell.maidens,
      runs: spell.conceded_runs,
      wickets: spell.wickets,
      economy: spell.economy_rate,
      dots: spell.dot_balls,
    }));

    // Get period score
    const periodScore = summary.sport_event_status?.period_scores?.find(
      p => p.number === inning.number,
    );

    // Map fall of wickets
    const fallOfWickets = (inning.fow || []).map(f => ({
      num: f.wicket_number.toString(),
      score: f.score_at_wicket.toString(),
      name: f.batsman?.name || 'Unknown',
      ov: f.over?.toString() || '',
    }));

    return {
      inningNumber: inning.number,
      battingTeamId: inning.batting_team,
      battingTeamName: battingTeam?.name || '',
      battingTeamFlag: countryCodeToFlagUrl(battingTeam?.country_code),
      bowlingTeamId: inning.bowling_team,
      bowlingTeamName: bowlingTeam?.name || '',
      bowlingTeamFlag: countryCodeToFlagUrl(bowlingTeam?.country_code),
      totals: {
        runs: periodScore?.home_score || periodScore?.away_score || 0,
        wickets: periodScore?.home_wickets || periodScore?.away_wickets || 0,
        overs: inning.overs_completed || 0,
        runRate: (inning.run_rate || 0).toFixed(2),
      },
      batsmen,
      bowlers,
      fallOfWickets,
    };
  });
}

// === Playing XI Data ===

export interface PlayingXITeam {
  id: string;
  name: string;
  abbreviation: string;
  flagUrl: string;
  players: Array<{
    id: string;
    name: string;
    type?: string;
    captain?: boolean;
    jerseyNumber?: number;
  }>;
}

export function mapLineupsToPlayingXI(
  lineups: MatchLineupsResponse,
): PlayingXITeam[] {
  return (lineups.lineups || []).map(team => ({
    id: team.id,
    name: team.name,
    abbreviation: team.abbreviation,
    flagUrl: '',
    players: (team.starting_lineup || []).map(p => ({
      id: p.id,
      name: p.name,
      type: p.type,
      captain: p.captain,
      jerseyNumber: p.jersey_number,
    })),
  }));
}

// === Player Profile Data ===

export interface PlayerProfileData {
  id: string;
  name: string;
  dateOfBirth?: string;
  nationality?: string;
  countryCode?: string;
  flagUrl: string;
  type?: string;
  bowlingStyle?: string;
  teams: Array<{
    id: string;
    name: string;
    abbreviation: string;
    active: boolean;
  }>;
}

export function mapPlayerProfile(
  response: PlayerProfileResponse,
): PlayerProfileData {
  return {
    id: response.player.id,
    name: response.player.name,
    dateOfBirth: response.player.date_of_birth,
    nationality: response.player.nationality,
    countryCode: response.player.country_code,
    flagUrl: countryCodeToFlagUrl(response.player.country_code),
    type: response.player.type,
    bowlingStyle: response.player.bowling_style,
    teams: (response.roles || [])
      .filter(r => r.active)
      .map(r => ({
        id: r.team.id,
        name: r.team.name,
        abbreviation: r.team.abbreviation,
        active: r.active,
      })),
  };
}

// =============================================
// Sportradar Cricket v2 API TypeScript Types
// =============================================

// === Base Entities ===

export interface Sport {
  id: string;
  name: string;
}

export interface Category {
  id: string;
  name: string;
  country_code?: string;
}

export interface Season {
  id: string;
  name: string;
  start_date: string;
  end_date: string;
  year: string;
}

export interface Tournament {
  id: string;
  name: string;
  type: 'test' | 'odi' | 't20' | 't20i' | 'the_hundred' | 'list_a';
  gender: 'men' | 'women';
  sport: Sport;
  category: Category;
  current_season?: Season;
}

export interface Venue {
  id: string;
  name: string;
  capacity?: number;
  city_name?: string;
  country_name?: string;
  map_coordinates?: string;
  country_code?: string;
  timezone?: string;
  bowling_ends?: Array<{ name: string }>;
}

export interface Competitor {
  id: string;
  name: string;
  country?: string;
  country_code?: string;
  abbreviation: string;
  qualifier?: 'home' | 'away';
  gender?: 'male' | 'female';
}

export interface Player {
  id: string;
  name: string;
  date_of_birth?: string;
  country_code?: string;
  nationality?: string;
  gender?: string;
  type?: string;
  bowling_style?: string;
  jersey_number?: number;
  height?: number;
  weight?: number;
}

// === Weather / Conditions ===

export interface WeatherInfo {
  rain_conditions?: string;
  sky_conditions?: string;
  temperature_range?: string;
  wind_conditions?: string;
  humidity?: number;
  wind_speed?: string;
}

export interface PitchInfo {
  boundary_position?: string;
  grass_cover?: string;
  pitch_moisture?: string;
  pitch_quality?: string;
  soil_type?: string;
  moisture_rating?: string;
}

export interface SportEventConditions {
  weather_info?: WeatherInfo;
  pitch_info?: PitchInfo;
  outfield_info?: { outfield_conditions?: string };
  type?: string;
  day_night?: string;
}

// === Sport Event ===

export interface TournamentRound {
  type: string;
  number?: number;
  name?: string;
}

export interface SportEvent {
  id: string;
  tournament_round?: TournamentRound;
  season?: Season;
  scheduled?: string;
  start_time_tbd?: boolean;
  tournament?: Tournament;
  status?: string;
  competitors?: Competitor[];
  venue?: Venue;
  sport_event_conditions?: SportEventConditions;
}

// === Match Status ===

export interface PeriodScore {
  home_score: number;
  away_score: number;
  type: string;
  number: number;
  allotted_overs?: number;
  display_overs?: number;
  home_wickets?: number;
  away_wickets?: number;
  display_score?: string;
}

export interface SportEventStatus {
  match_status: string;
  status: string;
  display_score?: string;
  winner_id?: string;
  toss_won_by?: string;
  toss_decision?: string;
  current_inning?: number;
  display_overs?: number;
  required_run_rate?: number;
  run_rate?: number;
  allotted_overs?: number;
  match_result_text?: string;
  period_scores?: PeriodScore[];
}

// === Timeline Events ===

export interface Striker {
  id: string;
  name: string;
  country_code?: string;
}

export interface BattingParams {
  connect?: string;
  shot_type?: string;
  stroke?: string;
  striker?: Striker;
  non_striker?: Striker;
  hit_to_boundary?: boolean;
  runs_scored?: number;
  angle_traversed?: number;
  zone_played_in?: string;
  distance_travelled?: string;
  crease_position?: string;
  trace?: string;
  expected_metrics?: {
    timing_score?: number;
    control_score?: number;
    xRuns?: number;
  };
}

export interface BowlingParams {
  bowling_from?: string;
  delivery_type?: string;
  beat_bat?: boolean;
  pitch_x?: number;
  pitch_y?: number;
  extra_runs_conceded?: number;
  extra_runs_type?: string;
  bowler?: Striker;
  other_bowler?: Striker;
  bowling_end?: string;
  run_up?: string;
  swing_degrees?: number;
  spin_degrees?: number;
  release_height?: number;
  expected_metrics?: {
    xWicket?: number;
  };
}

export interface FieldingParams {
  runs_saved?: number;
  overthrows?: number;
  run_out_missed?: boolean;
  catch_dropped?: boolean;
  fielded?: boolean;
  fielded_wicket_keeper?: boolean;
  misfielded?: boolean;
  stumping_missed?: boolean;
  pressure_applied?: boolean;
  fielder?: Striker;
}

export interface DismissalParams {
  dismissal_type?: string;
  dismissed_player?: Striker;
  caught_by?: Striker;
  stumped_by?: Striker;
  run_out_by?: Striker;
}

export interface TimelineEvent {
  id: number;
  type: string; // 'ball' | 'boundary' | 'six' | 'wicket' | 'wide' | 'no_ball' etc
  time: string;
  inning?: number;
  over_number?: number;
  ball_number?: number;
  display_overs?: string;
  display_score?: string;
  batting_params?: BattingParams;
  bowling_params?: BowlingParams;
  fielding_params?: FieldingParams;
  dismissal_params?: DismissalParams;
  period_name?: string;
}

// === Statistics ===

export interface PartnershipPlayer {
  id: string;
  name: string;
  status: string;
  balls_faced: number;
  dot_balls: number;
  fours: number;
  ones: number;
  order: number;
  runs: number;
  sixes: number;
  strike_rate: number;
  threes: number;
  twos: number;
}

export interface Partnership {
  wicket_number: number;
  minutes_at_crease: number;
  runs: number;
  runs_extras: number;
  start: number;
  end: number;
  balls_faced: number;
  overs: number;
  dismissed_player?: string;
  players: PartnershipPlayer[];
}

export interface BattingStats {
  partnerships?: Partnership[];
  batsmen?: BatsmanStats[];
}

export interface BatsmanStats {
  id: string;
  name: string;
  balls_faced: number;
  dot_balls: number;
  fours: number;
  sixes: number;
  runs: number;
  strike_rate: number;
  order: number;
  dismissal?: string;
  dismissed_by?: string;
  caught_by?: string;
}

export interface BowlerStats {
  id: string;
  name: string;
  overs_bowled: number;
  maidens: number;
  conceded_runs: number;
  wickets: number;
  economy_rate: number;
  dot_balls: number;
  no_balls: number;
  wides: number;
}

export interface BowlingSpell {
  bowling_extras: number;
  conceded_runs: number;
  dot_balls: number;
  economy_rate: number;
  maidens: number;
  overs_bowled: number;
  wickets: number;
  player: { id: string; name: string };
}

export interface TeamStatistics {
  batting?: BattingStats;
  bowling?: { bowling_spells?: BowlingSpell[] };
}

export interface InningsTeamStats {
  id: string;
  name: string;
  abbreviation: string;
  country_code?: string;
  statistics: TeamStatistics;
}

export interface Fow {
  wicket_number: number;
  score_at_wicket: number;
  batsman: { id: string; name: string };
  over: number;
}

export interface InningsStats {
  number: number;
  batting_team: string;
  bowling_team: string;
  overs_completed: number;
  run_rate?: number;
  wickets?: number;
  runs?: number;
  teams: InningsTeamStats[];
  fow?: Fow[];
}

export interface MatchStatistics {
  innings: InningsStats[];
}

// === Lineup ===

export interface LineupPlayer {
  id: string;
  name: string;
  type?: string;
  date_of_birth?: string;
  nationality?: string;
  country_code?: string;
  jersey_number?: number;
  order?: number;
  captain?: boolean;
  substitute?: boolean;
}

export interface LineupTeam {
  id: string;
  name: string;
  abbreviation: string;
  starting_lineup?: LineupPlayer[];
  substitutes?: LineupPlayer[];
}

// === Player Profile ===

export interface PlayerRole {
  type: string;
  active: boolean;
  team: Competitor;
  start_date?: string;
  end_date?: string;
}

export interface PlayerStatistic {
  type: string;  // 'test', 'odi', 't20i' etc
  matches: number;
  innings: number;
  not_outs?: number;
  runs?: number;
  highest_score?: number;
  average?: number;
  strike_rate?: number;
  hundreds?: number;
  fifties?: number;
  fours?: number;
  sixes?: number;
  wickets?: number;
  economy?: number;
  bowling_average?: number;
  catches?: number;
}

export interface PlayerProfile {
  player: Player;
  teams: Competitor[];
  roles: PlayerRole[];
  statistics?: PlayerStatistic[];
}

// === Tournament Leaders ===

export interface LeaderEntry {
  rank: number;
  player: Player;
  team?: Competitor;
  total?: number;
  average?: number;
  runs?: number;
  strike_rate?: number;
  wickets?: number;
  economy?: number;
}

export interface TournamentLeaders {
  batting?: {
    top_runs?: LeaderEntry[];
    top_average?: LeaderEntry[];
    top_strike_rate?: LeaderEntry[];
    top_fours?: LeaderEntry[];
    top_sixes?: LeaderEntry[];
    top_hundreds?: LeaderEntry[];
    top_fifties?: LeaderEntry[];
    highest_score?: LeaderEntry[];
  };
  bowling?: {
    top_wickets?: LeaderEntry[];
    top_economy?: LeaderEntry[];
    top_bowling_average?: LeaderEntry[];
    top_maidens?: LeaderEntry[];
    top_dot_balls?: LeaderEntry[];
  };
}

// === Standings ===

export interface StandingsTeam {
  team: Competitor;
  rank: number;
  played: number;
  win: number;
  loss: number;
  draw?: number;
  points: number;
  net_run_rate?: number;
}

export interface StandingsGroup {
  id: string;
  name: string;
  team_standings: StandingsTeam[];
}

// === API Response Wrappers ===

export interface TournamentsResponse {
  generated_at: string;
  tournaments: Tournament[];
}

export interface ScheduleResponse {
  generated_at: string;
  sport_events: SportEvent[];
}

export interface MatchSummaryResponse {
  generated_at: string;
  sport_event: SportEvent;
  sport_event_status: SportEventStatus;
  coverage?: any;
  match_notes?: any[];
  statistics?: MatchStatistics;
}

export interface MatchTimelineResponse {
  generated_at: string;
  sport_event: SportEvent;
  sport_event_status: SportEventStatus;
  coverage?: any;
  timeline: TimelineEvent[];
  statistics?: MatchStatistics;
}

export interface MatchLineupsResponse {
  generated_at: string;
  sport_event: SportEvent;
  lineups: LineupTeam[];
}

export interface PlayerProfileResponse {
  generated_at: string;
  player: Player;
  teams: Competitor[];
  roles: PlayerRole[];
  statistics?: any;
}

export interface TournamentInfoResponse {
  generated_at: string;
  tournament: Tournament;
  season?: Season;
  groups?: any[];
}

export interface TournamentLeadersResponse {
  generated_at: string;
  tournament: Tournament;
  season?: Season;
  leaders?: TournamentLeaders;
}

export interface TournamentStandingsResponse {
  generated_at: string;
  tournament: Tournament;
  season?: Season;
  standings?: StandingsGroup[];
}

export interface TournamentResultsResponse {
  generated_at: string;
  results: Array<{
    sport_event: SportEvent;
    sport_event_status: SportEventStatus;
  }>;
}

export interface TeamProfileResponse {
  generated_at: string;
  team: Competitor;
  players?: Player[];
}

export interface TeamResultsResponse {
  generated_at: string;
  results: Array<{
    sport_event: SportEvent;
    sport_event_status: SportEventStatus;
  }>;
}

export interface TeamScheduleResponse {
  generated_at: string;
  schedule: SportEvent[];
}

export interface TeamVersusResponse {
  generated_at: string;
  last_meetings: Array<{
    sport_event: SportEvent;
    sport_event_status: SportEventStatus;
  }>;
  next_meetings: Array<{
    sport_event: SportEvent;
  }>;
}

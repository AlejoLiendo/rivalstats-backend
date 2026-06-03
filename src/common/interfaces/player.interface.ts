export interface AllNBASeason {
  season: string;
  team_number: 1 | 2 | 3;
}

export interface AllDefensiveSeason {
  season: string;
  team_number: 1 | 2;
}

export interface PlayerAwards {
  mvp_seasons: string[];
  all_star_seasons: string[];
  champion_seasons: string[];
  finals_mvp_seasons: string[];
  defensive_player_of_year_seasons: string[];
  all_defensive_seasons: AllDefensiveSeason[];
  all_nba_seasons: AllNBASeason[];
  rookie_of_year_season: string | null
}

export interface PlayerStats {
  season: string;
  team: string;
  games_played: number;
  minutes: number;
  points: number;
  rebounds: number;
  assists: number;
  steals: number;
  blocks: number;
  turnovers: number;
  field_goal_percentage: number;
  three_point_percentage: number;
  free_throw_percentage: number;
}

export interface StatRanking {
  rank: number;
  label: string | null;
}

export interface PlayerComparison {
  playerId: number;
  playerName: string;
  info: PlayerInfo;
  stats: PlayerStats;
  awards: PlayerAwards;
  rankings: Record<string, StatRanking | null>;
  imageUrl: string;
}

export interface ComparisonResult {
  player1: PlayerComparison;
  player2: PlayerComparison;
  winners: Record<string, number>;
  totalWins: { player1: number; player2: number };
}

export interface PlayerInfo {
  id: number;
  full_name: string;
  first_name: string;
  last_name: string;
  position: string;
  height: string;
  weight: string;
  country: string;
  draft_year: string;
  draft_round: string;
  draft_number: string;
}
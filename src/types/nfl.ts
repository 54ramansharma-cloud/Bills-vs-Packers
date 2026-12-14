export interface QuarterMap {
  [quarter: string]: number;
}

export interface TeamMatchSide {
  name: string;
  abbr: string;
  score: number | null;
  record: string | null;
  quarters: QuarterMap | null;
}

export interface ScoringPlay {
  id: string;
  team: string;
  quarter: string | null;
  clock: string | null;
  description: string;
  homePoints: number | null;
  awayPoints: number | null;
}

export interface LiveMatchData {
  id: string;
  scheduled: string | null;
  status: 'Upcoming' | 'Live' | 'Final';
  rawStatus: string;
  quarter: number | null;
  clock: string | null;
  stadium: string;
  location: string | null;
  broadcastNetwork: string | null;
  homeTeam: TeamMatchSide;
  awayTeam: TeamMatchSide;
  possession: {
    teamAbbr: string;
    down: number | null;
    yfd: number | null;
    location: string | null;
  } | null;
  scoringPlays: ScoringPlay[];
}

export interface HistoricalMatch {
  matchDate: string;
  season: number;
  week: string;
  homeTeam: string;
  awayTeam: string;
  homeAbbr: 'BUF' | 'GB';
  awayAbbr: 'BUF' | 'GB';
  homeScore: number;
  awayScore: number;
  winnerAbbr: 'BUF' | 'GB' | 'TIE';
  quarterScores: {
    home: number[];
    away: number[];
  } | null;
  stadium: string;
  location: string;
  broadcastNetwork: string;
  teamStats: {
    home: {
      passingYards: number;
      rushingYards: number;
      totalYards: number;
      turnovers: number;
      thirdDown: string;
    };
    away: {
      passingYards: number;
      rushingYards: number;
      totalYards: number;
      turnovers: number;
      thirdDown: string;
    };
  } | null;
  notes: string;
  sourceLabel: string;
}

export interface MatchCenterResponse {
  configured: boolean;
  available: boolean;
  stale: boolean;
  lastUpdated: string | null;
  refreshIntervalSeconds: number;
  message: string | null;
  match: LiveMatchData | null;
  latestVerifiedHistorical: HistoricalMatch;
}

export interface PlayerStats {
  passingYards: number | null;
  passingTouchdowns: number | null;
  rushingYards: number | null;
  receivingYards: number | null;
  receptions: number | null;
  interceptions: number | null;
  tackles: number | null;
  sacks: number | null;
}

export interface PlayerProfile {
  id: string;
  name: string;
  jersey: string | null;
  position: string | null;
  status: string;
  isSpotlight: boolean;
  stats: PlayerStats;
}

export interface TeamSeasonStats {
  gamesPlayed: number | null;
  record: string | null;
  totalPoints: number | null;
  passingYards: number | null;
  rushingYards: number | null;
  totalOffensiveYards: number | null;
  turnovers: number | null;
  thirdDownPct: number | null;
  thirdDownDisplay: string | null;
  sacks: number | null;
  interceptionsForced: number | null;
  tackles: number | null;
}

export interface PlayersResponse {
  configured: boolean;
  available: boolean;
  stale: boolean;
  lastUpdated: string | null;
  message: string | null;
  teams: {
    BUF: { name: string; abbr: 'BUF'; teamStats: TeamSeasonStats | null; players: PlayerProfile[] };
    GB: { name: string; abbr: 'GB'; teamStats: TeamSeasonStats | null; players: PlayerProfile[] };
  } | null;
}

export interface ScheduleGame {
  id: string;
  scheduled: string | null;
  status: 'Upcoming' | 'Live' | 'Final';
  week: string | null;
  homeTeam: string;
  homeAbbr: string;
  awayTeam: string;
  awayAbbr: string;
  homeScore: number | null;
  awayScore: number | null;
  stadium: string;
  city: string | null;
  state: string | null;
  broadcastNetwork: string | null;
}

export interface ScheduleResponse {
  configured: boolean;
  available: boolean;
  stale: boolean;
  lastUpdated: string | null;
  message: string | null;
  seasonYear: number;
  seasonType: string;
  bills: ScheduleGame[];
  packers: ScheduleGame[];
  headToHead: ScheduleGame[];
}

export interface StadiumProfile {
  id: 'lambeau' | 'highmark';
  name: string;
  team: string;
  location: string;
  city: string;
  latitude: number;
  longitude: number;
  timezone: string;
  capacity: number;
  opened: string;
  surface: string;
  roofType: string;
  elevationFt: number;
  description: string;
}

export interface WeatherResponse {
  stadium: StadiumProfile;
  weather: {
    provider: string;
    temperatureF: number | null;
    temperatureC: number | null;
    feelsLikeF: number | null;
    humidityPct: number | null;
    precipitationIn: number | null;
    windSpeedMph: number | null;
    windGustsMph: number | null;
    windDirection: string | null;
    condition: string;
    observedAt: string;
  } | null;
  available: boolean;
  stale?: boolean;
  lastUpdated: string | null;
  message?: string;
}

export interface Article {
  slug: string;
  title: string;
  seoTitle: string;
  metaDescription: string;
  category: string;
  excerpt: string;
  contentMarkdown: string;
  authorName: string;
  publishedAt: string;
  updatedAt: string;
  imageUrl: string;
  imageAlt: string;
  imageCredit: string;
  sourceName: string;
  sourceUrl: string;
  relatedSlugs: string[];
}


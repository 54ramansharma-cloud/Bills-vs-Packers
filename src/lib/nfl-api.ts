import { getTempCache, setTempCache } from './cache';
import { HISTORICAL_MATCHES } from './verified-content';
import type {
  MatchCenterResponse,
  PlayerProfile,
  PlayersResponse,
  QuarterMap,
  ScheduleGame,
  ScheduleResponse,
  ScoringPlay,
  TeamSeasonStats,
} from '@/types/nfl';

let rateLimitedUntil = 0;

function getNflConfig() {
  return {
    apiKey: (process.env.SPORTRADAR_API_KEY || '').trim(),
    accessLevel: (process.env.SPORTRADAR_ACCESS_LEVEL || 'trial').trim(),
    locale: (process.env.SPORTRADAR_LOCALE || 'en').trim(),
    seasonYear: Number.parseInt(process.env.SPORTRADAR_SEASON_YEAR || '2026', 10),
    seasonType: (process.env.SPORTRADAR_SEASON_TYPE || 'REG').trim(),
    liveCacheTtlSeconds: Number.parseInt(process.env.NFL_CACHE_TTL_LIVE_SECONDS || '20', 10),
    staticCacheTtlSeconds: Number.parseInt(process.env.NFL_CACHE_TTL_STATIC_SECONDS || '300', 10),
  };
}

export function isSportradarConfigured(): boolean {
  return Boolean(getNflConfig().apiKey);
}

interface FetchResult<T> {
  ok: boolean;
  configured: boolean;
  stale: boolean;
  fetchedAt: string | null;
  data: T | null;
  message?: string;
}

async function fetchSportradarJson<T>(
  endpointPath: string,
  cacheKey: string,
  ttlSeconds: number,
): Promise<FetchResult<T>> {
  const cfg = getNflConfig();
  const cached = getTempCache<T>(cacheKey);

  if (cached && !cached.isExpired) {
    return {
      ok: true,
      configured: true,
      stale: false,
      fetchedAt: new Date(cached.fetchedAt).toISOString(),
      data: cached.value,
    };
  }

  if (!cfg.apiKey) {
    return {
      ok: false,
      configured: false,
      stale: false,
      fetchedAt: null,
      data: null,
      message:
        'Live NFL API data is currently unavailable because SPORTRADAR_API_KEY is not configured in environment variables.',
    };
  }

  if (Date.now() < rateLimitedUntil) {
    return {
      ok: Boolean(cached),
      configured: true,
      stale: Boolean(cached),
      fetchedAt: cached ? new Date(cached.fetchedAt).toISOString() : null,
      data: cached ? cached.value : null,
      message: 'NFL API rate limit window active; serving temporary cached data if available.',
    };
  }

  const url = `https://api.sportradar.com/nfl/official/${cfg.accessLevel}/v7/${cfg.locale}/${endpointPath.replace(/^\/+/, '')}`;

  try {
    const res = await fetch(url, {
      method: 'GET',
      headers: {
        'x-api-key': cfg.apiKey,
        Accept: 'application/json',
      },
      cache: 'no-store',
      signal: AbortSignal.timeout(9000),
    });

    if (res.status === 429) {
      const retryAfter = Number.parseInt(res.headers.get('retry-after') || '60', 10);
      rateLimitedUntil = Date.now() + Math.max(15, retryAfter) * 1000;
      return {
        ok: Boolean(cached),
        configured: true,
        stale: Boolean(cached),
        fetchedAt: cached ? new Date(cached.fetchedAt).toISOString() : null,
        data: cached ? cached.value : null,
        message: 'NFL API rate limit exceeded. Temporary cooldown active.',
      };
    }

    if (!res.ok) {
      return {
        ok: Boolean(cached),
        configured: true,
        stale: Boolean(cached),
        fetchedAt: cached ? new Date(cached.fetchedAt).toISOString() : null,
        data: cached ? cached.value : null,
        message: `NFL API request returned HTTP ${res.status}.`,
      };
    }

    const json = (await res.json()) as T;
    const fetchedAt = setTempCache(cacheKey, json, ttlSeconds);
    return {
      ok: true,
      configured: true,
      stale: false,
      fetchedAt: new Date(fetchedAt).toISOString(),
      data: json,
    };
  } catch {
    return {
      ok: Boolean(cached),
      configured: true,
      stale: Boolean(cached),
      fetchedAt: cached ? new Date(cached.fetchedAt).toISOString() : null,
      data: cached ? cached.value : null,
      message: 'Unable to reach the NFL data API right now.',
    };
  }
}

function mapGameStatus(status?: string): 'Upcoming' | 'Live' | 'Final' {
  const s = (status || '').toLowerCase();
  if (s === 'inprogress' || s === 'halftime') return 'Live';
  if (s === 'closed' || s === 'complete') return 'Final';
  return 'Upcoming';
}

/* eslint-disable @typescript-eslint/no-explicit-any */
function extractQuarterScores(teamObj: any): QuarterMap | null {
  if (!teamObj || !Array.isArray(teamObj.scoring)) return null;
  const map: QuarterMap = {};
  for (const item of teamObj.scoring) {
    if (item && item.number != null && item.points != null) {
      map[`Q${item.number}`] = item.points;
    }
  }
  return Object.keys(map).length ? map : null;
}

function extractScoringPlays(box: any): ScoringPlay[] {
  if (!box || !Array.isArray(box.scoring_drives)) return [];
  const plays: ScoringPlay[] = [];
  for (const drive of box.scoring_drives) {
    const team = drive.team?.alias || '';
    const quarter = drive.quarter ? `Q${drive.quarter}` : null;
    if (Array.isArray(drive.plays)) {
      for (const p of drive.plays) {
        if (p.scoring_play || p.description) {
          plays.push({
            id: p.id || `${plays.length}`,
            team,
            quarter,
            clock: p.clock || null,
            description: p.description || 'Scoring play',
            homePoints: p.home_points ?? null,
            awayPoints: p.away_points ?? null,
          });
        }
      }
    }
  }
  return plays.slice(-12).reverse();
}

export async function getSchedulesData(): Promise<ScheduleResponse> {
  const cfg = getNflConfig();
  const res = await fetchSportradarJson<any>(
    `games/${cfg.seasonYear}/${cfg.seasonType}/schedule.json`,
    `sr:schedule:${cfg.seasonYear}:${cfg.seasonType}`,
    cfg.staticCacheTtlSeconds,
  );

  if (!res.data) {
    return {
      configured: res.configured,
      available: false,
      stale: res.stale,
      lastUpdated: res.fetchedAt,
      message: res.message || null,
      seasonYear: cfg.seasonYear,
      seasonType: cfg.seasonType,
      bills: [],
      packers: [],
      headToHead: [],
    };
  }

  const rawGames: any[] = [];
  if (Array.isArray(res.data.weeks)) {
    for (const week of res.data.weeks) {
      for (const g of week.games || []) {
        rawGames.push({ ...g, _weekTitle: week.title || `Week ${week.sequence}` });
      }
    }
  } else if (Array.isArray(res.data.games)) {
    rawGames.push(...res.data.games);
  }

  const normalized: ScheduleGame[] = rawGames.map((g) => ({
    id: g.id,
    scheduled: g.scheduled || null,
    status: mapGameStatus(g.status),
    week: g._weekTitle || g.week?.title || null,
    homeTeam: g.home?.name || g.home?.alias || 'Home',
    homeAbbr: g.home?.alias || '',
    awayTeam: g.away?.name || g.away?.alias || 'Away',
    awayAbbr: g.away?.alias || '',
    homeScore: g.scoring?.home_points ?? g.home?.points ?? null,
    awayScore: g.scoring?.away_points ?? g.away?.points ?? null,
    stadium: g.venue?.name || 'TBA',
    city: g.venue?.city || null,
    state: g.venue?.state || null,
    broadcastNetwork: g.broadcast?.network || null,
  }));

  return {
    configured: true,
    available: true,
    stale: res.stale,
    lastUpdated: res.fetchedAt,
    message: null,
    seasonYear: cfg.seasonYear,
    seasonType: cfg.seasonType,
    bills: normalized.filter((g) => g.homeAbbr === 'BUF' || g.awayAbbr === 'BUF'),
    packers: normalized.filter((g) => g.homeAbbr === 'GB' || g.awayAbbr === 'GB'),
    headToHead: normalized.filter(
      (g) =>
        (g.homeAbbr === 'BUF' && g.awayAbbr === 'GB') ||
        (g.homeAbbr === 'GB' && g.awayAbbr === 'BUF'),
    ),
  };
}

export async function getMatchupCenterData(): Promise<MatchCenterResponse> {
  const cfg = getNflConfig();
  const sched = await getSchedulesData();
  const latestHistorical = HISTORICAL_MATCHES[0];

  if (!sched.available) {
    return {
      configured: sched.configured,
      available: false,
      stale: sched.stale,
      lastUpdated: sched.lastUpdated,
      refreshIntervalSeconds: cfg.liveCacheTtlSeconds,
      message: sched.message,
      match: null,
      latestVerifiedHistorical: latestHistorical,
    };
  }

  const target =
    sched.headToHead.find((g) => g.status === 'Live') ||
    sched.headToHead.find((g) => g.status === 'Upcoming') ||
    sched.headToHead[sched.headToHead.length - 1] ||
    null;

  if (!target) {
    return {
      configured: true,
      available: true,
      stale: sched.stale,
      lastUpdated: sched.lastUpdated,
      refreshIntervalSeconds: cfg.liveCacheTtlSeconds,
      message: `No Buffalo Bills vs Green Bay Packers game found in the ${cfg.seasonYear} ${cfg.seasonType} schedule.`,
      match: null,
      latestVerifiedHistorical: latestHistorical,
    };
  }

  const ttl = target.status === 'Live' ? cfg.liveCacheTtlSeconds : cfg.staticCacheTtlSeconds;
  const boxRes = await fetchSportradarJson<any>(
    `games/${target.id}/boxscore.json`,
    `sr:boxscore:${target.id}`,
    ttl,
  );
  const box = boxRes.data || {};
  const home = box.home || {};
  const away = box.away || {};
  const sit = box.situation || null;

  return {
    configured: true,
    available: true,
    stale: boxRes.stale,
    lastUpdated: boxRes.fetchedAt || sched.lastUpdated,
    refreshIntervalSeconds: cfg.liveCacheTtlSeconds,
    message: null,
    match: {
      id: target.id,
      scheduled: box.scheduled || target.scheduled,
      status: mapGameStatus(box.status || target.status),
      rawStatus: box.status || target.status,
      quarter: box.quarter ?? null,
      clock: box.clock ?? null,
      stadium: box.venue?.name || target.stadium,
      location:
        box.venue?.city && box.venue?.state
          ? `${box.venue.city}, ${box.venue.state}`
          : target.city && target.state
            ? `${target.city}, ${target.state}`
            : null,
      broadcastNetwork: box.broadcast?.network || target.broadcastNetwork,
      homeTeam: {
        name: `${home.market || ''} ${home.name || target.homeTeam}`.trim(),
        abbr: home.alias || target.homeAbbr,
        score: home.points ?? target.homeScore,
        record: home.record || null,
        quarters: extractQuarterScores(home),
      },
      awayTeam: {
        name: `${away.market || ''} ${away.name || target.awayTeam}`.trim(),
        abbr: away.alias || target.awayAbbr,
        score: away.points ?? target.awayScore,
        record: away.record || null,
        quarters: extractQuarterScores(away),
      },
      possession: sit?.possession?.alias
        ? {
            teamAbbr: sit.possession.alias,
            down: sit.down ?? null,
            yfd: sit.yfd ?? null,
            location: sit.location
              ? `${sit.location.alias || ''} ${sit.location.yardline ?? ''}`.trim()
              : null,
          }
        : null,
      scoringPlays: extractScoringPlays(box),
    },
    latestVerifiedHistorical: latestHistorical,
  };
}

const SPOTLIGHT = new Set([
  'josh allen',
  'jordan love',
  'james cook',
  'dalton kincaid',
  'tucker kraft',
  'josh jacobs',
  'khalil shakir',
  'christian watson',
]);

function normalizeSeasonStats(payload: any): TeamSeasonStats | null {
  if (!payload || !payload.record) return null;
  const r = payload.record;
  const opp = payload.opponents || {};
  const td = r.efficiency?.thirddown || {};
  const passingYards = r.passing?.yards ?? null;
  const rushingYards = r.rushing?.yards ?? null;

  return {
    gamesPlayed: payload.games_played ?? null,
    record:
      payload.wins != null && payload.losses != null
        ? `${payload.wins}-${payload.losses}${payload.ties ? `-${payload.ties}` : ''}`
        : null,
    totalPoints: r.points?.for ?? (typeof r.points === 'number' ? r.points : null),
    passingYards,
    rushingYards,
    totalOffensiveYards:
      r.total?.yards ??
      (passingYards != null || rushingYards != null ? (passingYards || 0) + (rushingYards || 0) : null),
    turnovers:
      r.turnovers?.total ??
      (r.passing?.interceptions != null && r.fumbles?.lost != null
        ? r.passing.interceptions + r.fumbles.lost
        : null),
    thirdDownPct: td.pct ?? null,
    thirdDownDisplay:
      td.successes != null && td.attempts != null ? `${td.successes}/${td.attempts} (${td.pct ?? 0}%)` : null,
    sacks: r.defense?.sacks ?? opp.defense?.sacks ?? null,
    interceptionsForced: r.defense?.interceptions ?? null,
    tackles: r.defense?.tackles ?? null,
  };
}

export async function getPlayersAndComparisonData(): Promise<PlayersResponse> {
  const cfg = getNflConfig();
  const hierarchy = await fetchSportradarJson<any>(
    'league/hierarchy.json',
    'sr:league:hierarchy',
    cfg.staticCacheTtlSeconds,
  );

  if (!hierarchy.data) {
    return {
      configured: hierarchy.configured,
      available: false,
      stale: hierarchy.stale,
      lastUpdated: hierarchy.fetchedAt,
      message: hierarchy.message || null,
      teams: null,
    };
  }

  const teamIds: Record<'BUF' | 'GB', string | null> = { BUF: null, GB: null };
  for (const conf of hierarchy.data.conferences || []) {
    for (const div of conf.divisions || []) {
      for (const t of div.teams || []) {
        const alias = String(t.alias || '').toUpperCase();
        if (alias === 'BUF' || alias === 'GB') teamIds[alias] = t.id;
      }
    }
  }

  if (!teamIds.BUF || !teamIds.GB) {
    return {
      configured: true,
      available: false,
      stale: false,
      lastUpdated: hierarchy.fetchedAt,
      message: 'Could not locate Buffalo Bills and Green Bay Packers IDs in NFL hierarchy.',
      teams: null,
    };
  }

  const [bufRoster, gbRoster, bufStats, gbStats] = await Promise.all([
    fetchSportradarJson<any>(`teams/${teamIds.BUF}/roster.json`, 'sr:roster:BUF', cfg.staticCacheTtlSeconds),
    fetchSportradarJson<any>(`teams/${teamIds.GB}/roster.json`, 'sr:roster:GB', cfg.staticCacheTtlSeconds),
    fetchSportradarJson<any>(
      `seasons/${cfg.seasonYear}/${cfg.seasonType}/teams/${teamIds.BUF}/statistics.json`,
      `sr:teamstats:${cfg.seasonYear}:${cfg.seasonType}:BUF`,
      cfg.staticCacheTtlSeconds,
    ),
    fetchSportradarJson<any>(
      `seasons/${cfg.seasonYear}/${cfg.seasonType}/teams/${teamIds.GB}/statistics.json`,
      `sr:teamstats:${cfg.seasonYear}:${cfg.seasonType}:GB`,
      cfg.staticCacheTtlSeconds,
    ),
  ]);

  const mapPlayers = (rosterJson: any, statsJson: any): PlayerProfile[] => {
    const statsById = new Map<string, any>();
    for (const p of statsJson?.players || []) {
      if (p.id) statsById.set(p.id, p);
    }

    const list: PlayerProfile[] = (rosterJson?.players || []).map((p: any) => {
      const s = statsById.get(p.id) || {};
      const name = p.name || `${p.first_name || ''} ${p.last_name || ''}`.trim();
      return {
        id: p.id,
        name,
        jersey: p.jersey || null,
        position: p.position || null,
        status: p.status || 'ACT',
        isSpotlight: SPOTLIGHT.has(name.toLowerCase()),
        stats: {
          passingYards: s.passing?.yards ?? null,
          passingTouchdowns: s.passing?.touchdowns ?? null,
          rushingYards: s.rushing?.yards ?? null,
          receivingYards: s.receiving?.yards ?? null,
          receptions: s.receiving?.receptions ?? null,
          interceptions: s.defense?.interceptions ?? s.passing?.interceptions ?? null,
          tackles: s.defense?.tackles ?? null,
          sacks: s.defense?.sacks ?? null,
        },
      };
    });

    list.sort((a, b) => Number(b.isSpotlight) - Number(a.isSpotlight));
    return list;
  };

  return {
    configured: true,
    available: true,
    stale: bufRoster.stale || gbRoster.stale,
    lastUpdated: bufStats.fetchedAt || bufRoster.fetchedAt,
    message: null,
    teams: {
      BUF: {
        name: 'Buffalo Bills',
        abbr: 'BUF',
        teamStats: normalizeSeasonStats(bufStats.data),
        players: mapPlayers(bufRoster.data, bufStats.data),
      },
      GB: {
        name: 'Green Bay Packers',
        abbr: 'GB',
        teamStats: normalizeSeasonStats(gbStats.data),
        players: mapPlayers(gbRoster.data, gbStats.data),
      },
    },
  };
}
/* eslint-enable @typescript-eslint/no-explicit-any */

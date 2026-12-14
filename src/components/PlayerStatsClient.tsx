'use client';

import React, { useMemo, useState } from 'react';
import { AlertCircle, RefreshCw, Search, Users } from 'lucide-react';
import type { PlayerProfile, PlayersResponse } from '@/types/nfl';

function fmt(n: number | null) {
  return n == null ? '—' : n.toLocaleString();
}

export function PlayerStatsClient({
  playersData: initialPlayersData,
  defaultTeam = 'BUF',
}: {
  playersData: PlayersResponse;
  defaultTeam?: 'BUF' | 'GB';
}) {
  const [playersData, setPlayersData] = useState<PlayersResponse>(initialPlayersData);
  const [team, setTeam] = useState<'BUF' | 'GB'>(defaultTeam);
  const [search, setSearch] = useState('');
  const [pos, setPos] = useState('ALL');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  async function handleRefresh() {
    setLoading(true);
    setErrorMsg(null);
    try {
      const res = await fetch('/api/players', { cache: 'no-store' });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const next = (await res.json()) as PlayersResponse;
      setPlayersData(next);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to refresh player stats.');
    } finally {
      setLoading(false);
    }
  }

  const teamData = playersData.teams?.[team] || null;

  const positions = useMemo(() => {
    if (!teamData) return ['ALL'];
    const set = new Set<string>();
    for (const p of teamData.players) {
      if (p.position) set.add(p.position);
    }
    return ['ALL', ...Array.from(set).sort()];
  }, [teamData]);

  const filtered = useMemo(() => {
    if (!teamData) return [];
    const q = search.trim().toLowerCase();
    return teamData.players.filter((p) => {
      if (pos !== 'ALL' && p.position !== pos) return false;
      if (q && !p.name.toLowerCase().includes(q) && !(p.position || '').toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });
  }, [teamData, search, pos]);

  const spotlights: PlayerProfile[] = useMemo(() => {
    if (!playersData.teams) return [];
    const all = [...playersData.teams.BUF.players, ...playersData.teams.GB.players];
    return ['Josh Allen', 'Jordan Love', 'James Cook', 'Dalton Kincaid']
      .map((name) => all.find((p) => p.name.toLowerCase() === name.toLowerCase()))
      .filter((p): p is PlayerProfile => Boolean(p));
  }, [playersData]);

  return (
    <section className="border-t border-slate-800/80 py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-turf-400">
              <Users className="h-4 w-4" />
              Official Team Rosters
            </div>
            <h2 className="mt-1 font-display text-2xl font-extrabold uppercase text-white sm:text-3xl">
              Player Statistics
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="flex rounded-xl border border-slate-700/80 bg-navy-900 p-1">
              <button
                type="button"
                onClick={() => {
                  setTeam('BUF');
                  setPos('ALL');
                }}
                className={`rounded-lg px-3.5 py-2 text-xs font-bold uppercase tracking-wider transition-colors ${
                  team === 'BUF' ? 'bg-blue-700 text-white' : 'text-slate-300 hover:text-white'
                }`}
              >
                Buffalo Bills
              </button>
              <button
                type="button"
                onClick={() => {
                  setTeam('GB');
                  setPos('ALL');
                }}
                className={`rounded-lg px-3.5 py-2 text-xs font-bold uppercase tracking-wider transition-colors ${
                  team === 'GB'
                    ? 'bg-turf-900 text-emerald-200 ring-1 ring-turf-500/40'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                Green Bay Packers
              </button>
            </div>

            <button
              type="button"
              onClick={() => void handleRefresh()}
              disabled={loading}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-navy-900 px-3 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-turf-400 disabled:opacity-60"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
              Refresh
            </button>
          </div>
        </div>

        {errorMsg && (
          <div className="mb-4 rounded-xl border border-red-500/40 bg-red-950/40 p-3.5 text-xs text-red-200">
            {errorMsg}
          </div>
        )}

        {!playersData.available || !teamData ? (
          <div className="editorial-card rounded-2xl p-5 sm:p-8">
            <div className="flex items-start gap-3 rounded-xl border border-slate-700 bg-navy-950/80 p-4 text-sm text-slate-200">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-turf-400" />
              <div>
                <h3 className="font-semibold text-white">Authorized NFL Roster Feed Required</h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-300 sm:text-sm">
                  {playersData.message ||
                    'Player statistics are fetched strictly on demand from the authorized NFL API with no database and no invented numbers.'}
                </p>
              </div>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { name: 'Josh Allen', team: 'Buffalo Bills', role: 'QB • #17' },
                { name: 'Jordan Love', team: 'Green Bay Packers', role: 'QB • #10' },
                { name: 'James Cook', team: 'Buffalo Bills', role: 'RB • #4' },
                { name: 'Dalton Kincaid', team: 'Buffalo Bills', role: 'TE • #86' },
              ].map((p) => (
                <div key={p.name} className="editorial-subcard rounded-xl p-4">
                  <div className="text-xs font-semibold uppercase tracking-wider text-turf-400">
                    {p.team}
                  </div>
                  <div className="mt-1 font-display text-xl font-bold uppercase text-white">
                    {p.name}
                  </div>
                  <div className="text-xs text-slate-400">{p.role}</div>
                  <div className="mt-3 border-t border-slate-800 pt-2.5 text-xs text-slate-400">
                    Live statistics populate when SPORTRADAR_API_KEY is active.
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <>
            {spotlights.length > 0 && (
              <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {spotlights.map((p) => (
                  <div key={p.id} className="editorial-card rounded-xl p-4">
                    <div className="flex items-center justify-between text-xs text-slate-400">
                      <span>{p.position || 'NFL'}</span>
                      <span className="font-mono font-bold text-turf-400">#{p.jersey || '--'}</span>
                    </div>
                    <h3 className="mt-1 font-display text-xl font-bold uppercase text-white">
                      {p.name}
                    </h3>
                    <dl className="mt-3 grid grid-cols-2 gap-2 border-t border-slate-800 pt-3 text-xs">
                      <div>
                        <dt className="text-slate-400">Pass Yds</dt>
                        <dd className="font-mono font-bold text-white">{fmt(p.stats.passingYards)}</dd>
                      </div>
                      <div>
                        <dt className="text-slate-400">Pass TD</dt>
                        <dd className="font-mono font-bold text-white">
                          {fmt(p.stats.passingTouchdowns)}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-slate-400">Rush Yds</dt>
                        <dd className="font-mono font-bold text-white">{fmt(p.stats.rushingYards)}</dd>
                      </div>
                      <div>
                        <dt className="text-slate-400">Rec Yds</dt>
                        <dd className="font-mono font-bold text-white">
                          {fmt(p.stats.receivingYards)}
                        </dd>
                      </div>
                    </dl>
                  </div>
                ))}
              </div>
            )}

            <div className="editorial-card rounded-2xl p-5 sm:p-6">
              <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="relative max-w-sm flex-1">
                  <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                  <input
                    type="search"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder={`Search ${teamData.name} roster...`}
                    aria-label="Search roster"
                    className="w-full rounded-lg border border-slate-700 bg-navy-950 py-2 pl-9 pr-3 text-sm text-white placeholder-slate-500 focus:border-turf-400 focus:outline-none"
                  />
                </div>

                <div className="flex items-center gap-2">
                  <label htmlFor="player-pos" className="text-xs font-semibold uppercase text-slate-400">
                    Position:
                  </label>
                  <select
                    id="player-pos"
                    value={pos}
                    onChange={(e) => setPos(e.target.value)}
                    className="rounded-lg border border-slate-700 bg-navy-950 px-3 py-2 text-xs font-semibold text-white focus:border-turf-400 focus:outline-none"
                  >
                    {positions.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {filtered.length === 0 ? (
                <div className="editorial-subcard rounded-xl p-4 text-sm text-slate-400">
                  No players match your search filter.
                </div>
              ) : (
                <>
                  {/* Mobile Card Layout */}
                  <div className="grid gap-3 md:hidden">
                    {filtered.slice(0, 40).map((player) => (
                      <div key={player.id} className="editorial-subcard rounded-xl p-4">
                        <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                          <div className="font-semibold text-white">
                            <span className="mr-1.5 font-mono text-xs text-turf-400">
                              #{player.jersey || '--'}
                            </span>
                            {player.name}
                          </div>
                          <span className="rounded bg-navy-800 px-2 py-0.5 font-mono text-xs text-slate-300">
                            {player.position || '—'}
                          </span>
                        </div>
                        <dl className="mt-2.5 grid grid-cols-4 gap-2 text-center text-[11px]">
                          <div>
                            <dt className="text-slate-400">Pass</dt>
                            <dd className="font-mono font-semibold text-white">
                              {fmt(player.stats.passingYards)}
                            </dd>
                          </div>
                          <div>
                            <dt className="text-slate-400">Rush</dt>
                            <dd className="font-mono font-semibold text-white">
                              {fmt(player.stats.rushingYards)}
                            </dd>
                          </div>
                          <div>
                            <dt className="text-slate-400">Rec</dt>
                            <dd className="font-mono font-semibold text-white">
                              {fmt(player.stats.receivingYards)}
                            </dd>
                          </div>
                          <div>
                            <dt className="text-slate-400">Tkl / Sck</dt>
                            <dd className="font-mono font-semibold text-white">
                              {fmt(player.stats.tackles)}/{fmt(player.stats.sacks)}
                            </dd>
                          </div>
                        </dl>
                      </div>
                    ))}
                  </div>

                  {/* Desktop Table Layout */}
                  <div className="hidden overflow-x-auto md:block">
                    <table className="w-full text-left text-sm">
                      <thead>
                        <tr className="border-b border-slate-800 text-xs uppercase tracking-wider text-slate-400">
                          <th className="py-2.5 pr-4">Player</th>
                          <th className="px-2 py-2.5">Pos</th>
                          <th className="px-2 py-2.5 text-right">Pass Yds</th>
                          <th className="px-2 py-2.5 text-right">TD</th>
                          <th className="px-2 py-2.5 text-right">Rush Yds</th>
                          <th className="px-2 py-2.5 text-right">Rec Yds</th>
                          <th className="px-2 py-2.5 text-right">INT</th>
                          <th className="px-2 py-2.5 text-right">Tackles</th>
                          <th className="py-2.5 pl-2 text-right">Sacks</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-800/70 tabular-nums">
                        {filtered.slice(0, 60).map((player) => (
                          <tr key={player.id} className="hover:bg-navy-900/60">
                            <td className="py-2.5 pr-4 font-semibold text-white">
                              <span className="mr-2 font-mono text-xs text-slate-400">
                                #{player.jersey || '--'}
                              </span>
                              {player.name}
                            </td>
                            <td className="px-2 py-2.5 font-mono text-xs text-slate-300">
                              {player.position || '—'}
                            </td>
                            <td className="px-2 py-2.5 text-right font-mono">
                              {fmt(player.stats.passingYards)}
                            </td>
                            <td className="px-2 py-2.5 text-right font-mono">
                              {fmt(player.stats.passingTouchdowns)}
                            </td>
                            <td className="px-2 py-2.5 text-right font-mono">
                              {fmt(player.stats.rushingYards)}
                            </td>
                            <td className="px-2 py-2.5 text-right font-mono">
                              {fmt(player.stats.receivingYards)}
                            </td>
                            <td className="px-2 py-2.5 text-right font-mono">
                              {fmt(player.stats.interceptions)}
                            </td>
                            <td className="px-2 py-2.5 text-right font-mono">
                              {fmt(player.stats.tackles)}
                            </td>
                            <td className="py-2.5 pl-2 text-right font-mono">
                              {fmt(player.stats.sacks)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </>
              )}
            </div>
          </>
        )}
      </div>
    </section>
  );
}

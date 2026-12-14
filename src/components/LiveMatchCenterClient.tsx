'use client';

import React, { useState } from 'react';
import { Activity, AlertCircle, Clock, RefreshCw, ShieldCheck } from 'lucide-react';
import type { MatchCenterResponse } from '@/types/nfl';
import { TeamLogo } from './TeamLogo';

export function LiveMatchCenterClient({
  initialData,
}: {
  initialData: MatchCenterResponse;
}) {
  const [data, setData] = useState<MatchCenterResponse>(initialData);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  async function handleRefresh() {
    setLoading(true);
    setErrorMsg(null);
    try {
      const res = await fetch('/api/match-center', { cache: 'no-store' });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error || `Request failed (HTTP ${res.status})`);
      }
      const next = (await res.json()) as MatchCenterResponse;
      setData(next);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to refresh live match data.');
    } finally {
      setLoading(false);
    }
  }

  const match = data.match;
  const hist = data.latestVerifiedHistorical;

  const awayIsBills = match ? match.awayTeam.abbr === 'BUF' : true;
  const billsSide = match ? (awayIsBills ? match.awayTeam : match.homeTeam) : null;
  const packersSide = match ? (awayIsBills ? match.homeTeam : match.awayTeam) : null;
  const quarters = ['Q1', 'Q2', 'Q3', 'Q4'];

  return (
    <section className="py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-turf-400">
              <Activity className="h-4 w-4" />
              On-Demand Scoreboard
            </div>
            <h2 className="mt-1 font-display text-2xl font-extrabold uppercase text-white sm:text-3xl">
              Live Match Center
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 text-xs text-slate-300">
            <span className="rounded-lg border border-slate-700/80 bg-navy-900 px-3 py-1.5">
              Last Updated:{' '}
              <span className="font-mono text-white">
                {data.lastUpdated
                  ? new Date(data.lastUpdated).toLocaleTimeString()
                  : 'Checked on page load'}
              </span>
            </span>
            <button
              type="button"
              onClick={() => void handleRefresh()}
              disabled={loading}
              className="inline-flex items-center gap-1.5 rounded-lg border border-turf-500/40 bg-turf-950 px-3.5 py-1.5 font-semibold text-emerald-200 transition-colors hover:bg-turf-900 disabled:opacity-60"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
              {loading ? 'Refreshing...' : 'Refresh'}
            </button>
          </div>
        </div>

        {errorMsg && (
          <div className="mb-4 rounded-xl border border-red-500/40 bg-red-950/40 p-3.5 text-xs text-red-200">
            {errorMsg}
          </div>
        )}

        {!match ? (
          <div className="editorial-card rounded-2xl p-5 sm:p-8">
            <div className="flex items-start gap-3 rounded-xl border border-slate-700 bg-navy-950/80 p-4 text-sm text-slate-200">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-turf-400" />
              <div>
                <h3 className="font-semibold text-white">Live Match Feed Unavailable</h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-300 sm:text-sm">
                  {data.message ||
                    'Live scores, active quarter clock, and play-by-play updates appear here when SPORTRADAR_API_KEY is configured and a matchup is active.'}
                </p>
              </div>
            </div>

            <div className="mt-6 rounded-xl border border-slate-800 bg-navy-950/70 p-5">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3 text-xs">
                <span className="inline-flex items-center gap-1.5 font-bold uppercase tracking-wider text-emerald-300">
                  <ShieldCheck className="h-4 w-4" />
                  Latest Verified Historical Result ({hist.matchDate})
                </span>
                <span className="text-slate-400">
                  {hist.stadium} • {hist.broadcastNetwork}
                </span>
              </div>

              <div className="mt-4 grid items-center gap-4 sm:grid-cols-3">
                <div className="flex items-center gap-3">
                  <TeamLogo team="BUF" size="sm" />
                  <div>
                    <div className="font-display text-lg font-bold uppercase text-white">
                      Buffalo Bills
                    </div>
                    <div className="text-xs text-slate-400">
                      {hist.awayAbbr === 'BUF' ? 'Away' : 'Home'}
                    </div>
                  </div>
                </div>
                <div className="text-center font-display text-4xl font-extrabold tabular-nums text-white">
                  {hist.awayAbbr === 'BUF' ? hist.awayScore : hist.homeScore}
                  <span className="mx-3 text-slate-500">–</span>
                  <span className="text-emerald-300">
                    {hist.homeAbbr === 'GB' ? hist.homeScore : hist.awayScore}
                  </span>
                </div>
                <div className="flex items-center justify-start gap-3 sm:justify-end">
                  <div className="text-left sm:text-right">
                    <div className="font-display text-lg font-bold uppercase text-white">
                      Green Bay Packers
                    </div>
                    <div className="text-xs text-slate-400">
                      {hist.homeAbbr === 'GB' ? 'Home' : 'Away'}
                    </div>
                  </div>
                  <TeamLogo team="GB" size="sm" />
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-slate-300">{hist.notes}</p>
            </div>
          </div>
        ) : (
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="editorial-card rounded-2xl p-5 sm:p-6 lg:col-span-2">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4">
                <span className="rounded-md border border-turf-500/40 bg-turf-950 px-3 py-1 text-xs font-bold uppercase tracking-wider text-emerald-200">
                  {match.status}
                </span>
                <div className="flex items-center gap-2 font-mono text-xs text-slate-300">
                  <Clock className="h-4 w-4 text-turf-400" />
                  <span>
                    {match.quarter != null ? `Quarter ${match.quarter}` : 'Scheduled'}{' '}
                    {match.clock ? `• ${match.clock}` : ''}
                  </span>
                </div>
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div className="editorial-subcard flex items-center justify-between rounded-xl p-4">
                  <div className="flex items-center gap-3">
                    <TeamLogo team="BUF" size="md" />
                    <div>
                      <div className="font-display text-xl font-bold uppercase text-white">
                        Buffalo Bills
                      </div>
                      <div className="text-xs text-slate-400">
                        {match.possession?.teamAbbr === 'BUF' ? 'Possession' : 'BUF'}
                      </div>
                    </div>
                  </div>
                  <span className="font-display text-4xl font-extrabold tabular-nums text-white">
                    {billsSide?.score ?? '—'}
                  </span>
                </div>

                <div className="editorial-subcard flex items-center justify-between rounded-xl p-4">
                  <div className="flex items-center gap-3">
                    <TeamLogo team="GB" size="md" />
                    <div>
                      <div className="font-display text-xl font-bold uppercase text-white">
                        Green Bay Packers
                      </div>
                      <div className="text-xs text-slate-400">
                        {match.possession?.teamAbbr === 'GB' ? 'Possession' : 'GB'}
                      </div>
                    </div>
                  </div>
                  <span className="font-display text-4xl font-extrabold tabular-nums text-emerald-300">
                    {packersSide?.score ?? '—'}
                  </span>
                </div>
              </div>

              {/* Compact Quarter Score Grid (fits 320px without horizontal scroll) */}
              <div className="mt-5 rounded-xl border border-slate-800 bg-navy-950/70 p-3 sm:p-4">
                <div className="grid grid-cols-6 gap-1 border-b border-slate-800 pb-2 text-center text-[11px] font-semibold uppercase text-slate-400">
                  <div className="text-left">Team</div>
                  {quarters.map((q) => (
                    <div key={q}>{q}</div>
                  ))}
                  <div className="text-right">T</div>
                </div>
                <div className="grid grid-cols-6 gap-1 border-b border-slate-800/60 py-2.5 text-center font-mono text-xs tabular-nums">
                  <div className="text-left font-sans font-semibold text-white">BUF</div>
                  {quarters.map((q) => (
                    <div key={q} className="text-slate-300">
                      {billsSide?.quarters?.[q] ?? '—'}
                    </div>
                  ))}
                  <div className="text-right font-bold text-white">{billsSide?.score ?? '—'}</div>
                </div>
                <div className="grid grid-cols-6 gap-1 pt-2.5 text-center font-mono text-xs tabular-nums">
                  <div className="text-left font-sans font-semibold text-white">GB</div>
                  {quarters.map((q) => (
                    <div key={q} className="text-slate-300">
                      {packersSide?.quarters?.[q] ?? '—'}
                    </div>
                  ))}
                  <div className="text-right font-bold text-emerald-300">
                    {packersSide?.score ?? '—'}
                  </div>
                </div>
              </div>
            </div>

            <div className="editorial-card rounded-2xl p-5 sm:p-6">
              <h3 className="font-display text-xl font-bold uppercase text-white">Scoring Updates</h3>
              <p className="mt-1 text-xs text-slate-400">Official API scoring plays</p>
              <div className="mt-4 space-y-3">
                {match.scoringPlays.length === 0 ? (
                  <div className="editorial-subcard rounded-xl p-4 text-xs text-slate-400">
                    No scoring plays reported yet for this matchup.
                  </div>
                ) : (
                  match.scoringPlays.map((p) => (
                    <div key={p.id} className="editorial-subcard rounded-xl p-3.5 text-xs">
                      <div className="flex items-center justify-between font-mono text-[11px] text-slate-400">
                        <span className="font-bold text-turf-400">
                          {p.team} {p.quarter ? `• ${p.quarter}` : ''}
                        </span>
                        <span>{p.clock || ''}</span>
                      </div>
                      <p className="mt-1.5 leading-relaxed text-slate-200">{p.description}</p>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

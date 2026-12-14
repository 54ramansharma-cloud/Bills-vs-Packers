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
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-crimson-600">
              <Activity className="h-4 w-4" />
              On-Demand Scoreboard
            </div>
            <h2 className="mt-1 font-display text-2xl font-extrabold uppercase text-navy-950 sm:text-3xl">
              Live Match Center
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 text-xs text-slate-600">
            <span className="rounded-lg border border-sky-200 bg-white px-3 py-1.5 shadow-sm">
              Last Updated:{' '}
              <span className="font-mono font-semibold text-navy-950">
                {data.lastUpdated
                  ? new Date(data.lastUpdated).toLocaleTimeString()
                  : 'Checked on page load'}
              </span>
            </span>
            <button
              type="button"
              onClick={() => void handleRefresh()}
              disabled={loading}
              className="inline-flex items-center gap-1.5 rounded-lg bg-navy-700 px-3.5 py-1.5 font-semibold text-white transition-colors hover:bg-crimson-600 disabled:opacity-60"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
              {loading ? 'Refreshing...' : 'Refresh'}
            </button>
          </div>
        </div>

        {errorMsg && (
          <div className="mb-4 rounded-xl border border-crimson-500/40 bg-crimson-50 p-3.5 text-xs text-crimson-700">
            {errorMsg}
          </div>
        )}

        {!match ? (
          <div className="editorial-card rounded-2xl p-5 sm:p-8">
            <div className="flex items-start gap-3 rounded-xl border border-sky-200 bg-skylight-50 p-4 text-sm text-slate-700">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-crimson-600" />
              <div>
                <h3 className="font-bold text-navy-950">Live Match Feed Unavailable</h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm">
                  {data.message ||
                    'Live scores, active quarter clock, and play-by-play updates appear here when SPORTRADAR_API_KEY is configured and a matchup is active.'}
                </p>
              </div>
            </div>

            <div className="mt-6 rounded-xl border border-sky-200 bg-skylight-50 p-5">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-sky-200 pb-3 text-xs">
                <span className="inline-flex items-center gap-1.5 font-bold uppercase tracking-wider text-navy-700">
                  <ShieldCheck className="h-4 w-4 text-crimson-600" />
                  Latest Verified Historical Result ({hist.matchDate})
                </span>
                <span className="font-medium text-slate-600">
                  {hist.stadium} • {hist.broadcastNetwork}
                </span>
              </div>

              <div className="mt-4 grid items-center gap-4 sm:grid-cols-3">
                <div className="flex items-center gap-3">
                  <TeamLogo team="BUF" size="sm" />
                  <div>
                    <div className="font-display text-lg font-bold uppercase text-navy-950">
                      Buffalo Bills
                    </div>
                    <div className="text-xs text-slate-500">
                      {hist.awayAbbr === 'BUF' ? 'Away' : 'Home'}
                    </div>
                  </div>
                </div>
                <div className="text-center font-display text-4xl font-extrabold tabular-nums text-navy-950">
                  {hist.awayAbbr === 'BUF' ? hist.awayScore : hist.homeScore}
                  <span className="mx-3 text-slate-400">–</span>
                  <span className="text-crimson-600">
                    {hist.homeAbbr === 'GB' ? hist.homeScore : hist.awayScore}
                  </span>
                </div>
                <div className="flex items-center justify-start gap-3 sm:justify-end">
                  <div className="text-left sm:text-right">
                    <div className="font-display text-lg font-bold uppercase text-navy-950">
                      Green Bay Packers
                    </div>
                    <div className="text-xs text-slate-500">
                      {hist.homeAbbr === 'GB' ? 'Home' : 'Away'}
                    </div>
                  </div>
                  <TeamLogo team="GB" size="sm" />
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-slate-700">{hist.notes}</p>
            </div>
          </div>
        ) : (
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="editorial-card rounded-2xl p-5 sm:p-6 lg:col-span-2">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-sky-100 pb-4">
                <span className="rounded-md bg-crimson-600 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
                  {match.status}
                </span>
                <div className="flex items-center gap-2 font-mono text-xs font-semibold text-navy-900">
                  <Clock className="h-4 w-4 text-crimson-600" />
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
                      <div className="font-display text-xl font-bold uppercase text-navy-950">
                        Buffalo Bills
                      </div>
                      <div className="text-xs text-slate-500">
                        {match.possession?.teamAbbr === 'BUF' ? 'Possession' : 'BUF'}
                      </div>
                    </div>
                  </div>
                  <span className="font-display text-4xl font-extrabold tabular-nums text-navy-700">
                    {billsSide?.score ?? '—'}
                  </span>
                </div>

                <div className="editorial-subcard flex items-center justify-between rounded-xl p-4">
                  <div className="flex items-center gap-3">
                    <TeamLogo team="GB" size="md" />
                    <div>
                      <div className="font-display text-xl font-bold uppercase text-navy-950">
                        Green Bay Packers
                      </div>
                      <div className="text-xs text-slate-500">
                        {match.possession?.teamAbbr === 'GB' ? 'Possession' : 'GB'}
                      </div>
                    </div>
                  </div>
                  <span className="font-display text-4xl font-extrabold tabular-nums text-crimson-600">
                    {packersSide?.score ?? '—'}
                  </span>
                </div>
              </div>

              <div className="mt-5 rounded-xl border border-sky-200 bg-skylight-50 p-3 sm:p-4">
                <div className="grid grid-cols-6 gap-1 border-b border-sky-200 pb-2 text-center text-[11px] font-bold uppercase text-slate-500">
                  <div className="text-left">Team</div>
                  {quarters.map((q) => (
                    <div key={q}>{q}</div>
                  ))}
                  <div className="text-right">T</div>
                </div>
                <div className="grid grid-cols-6 gap-1 border-b border-sky-100 py-2.5 text-center font-mono text-xs tabular-nums">
                  <div className="text-left font-sans font-bold text-navy-950">BUF</div>
                  {quarters.map((q) => (
                    <div key={q} className="text-slate-700">
                      {billsSide?.quarters?.[q] ?? '—'}
                    </div>
                  ))}
                  <div className="text-right font-bold text-navy-700">{billsSide?.score ?? '—'}</div>
                </div>
                <div className="grid grid-cols-6 gap-1 pt-2.5 text-center font-mono text-xs tabular-nums">
                  <div className="text-left font-sans font-bold text-navy-950">GB</div>
                  {quarters.map((q) => (
                    <div key={q} className="text-slate-700">
                      {packersSide?.quarters?.[q] ?? '—'}
                    </div>
                  ))}
                  <div className="text-right font-bold text-crimson-600">
                    {packersSide?.score ?? '—'}
                  </div>
                </div>
              </div>
            </div>

            <div className="editorial-card rounded-2xl p-5 sm:p-6">
              <h3 className="font-display text-xl font-bold uppercase text-navy-950">
                Scoring Updates
              </h3>
              <p className="mt-1 text-xs text-slate-500">Official API scoring plays</p>
              <div className="mt-4 space-y-3">
                {match.scoringPlays.length === 0 ? (
                  <div className="editorial-subcard rounded-xl p-4 text-xs text-slate-600">
                    No scoring plays reported yet for this matchup.
                  </div>
                ) : (
                  match.scoringPlays.map((p) => (
                    <div key={p.id} className="editorial-subcard rounded-xl p-3.5 text-xs">
                      <div className="flex items-center justify-between font-mono text-[11px] text-slate-500">
                        <span className="font-bold text-crimson-600">
                          {p.team} {p.quarter ? `• ${p.quarter}` : ''}
                        </span>
                        <span>{p.clock || ''}</span>
                      </div>
                      <p className="mt-1.5 leading-relaxed text-slate-700">{p.description}</p>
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

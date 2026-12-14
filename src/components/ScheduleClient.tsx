'use client';

import React, { useState } from 'react';
import { AlertCircle, CalendarDays, RefreshCw } from 'lucide-react';
import type { ScheduleGame, ScheduleResponse } from '@/types/nfl';

export function ScheduleClient({
  schedule: initialSchedule,
  defaultTab = 'bills',
}: {
  schedule: ScheduleResponse;
  defaultTab?: 'bills' | 'packers' | 'headToHead';
}) {
  const [schedule, setSchedule] = useState<ScheduleResponse>(initialSchedule);
  const [tab, setTab] = useState<'bills' | 'packers' | 'headToHead'>(defaultTab);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  async function handleRefresh() {
    setLoading(true);
    setErrorMsg(null);
    try {
      const res = await fetch('/api/schedule', { cache: 'no-store' });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const next = (await res.json()) as ScheduleResponse;
      setSchedule(next);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to refresh schedule.');
    } finally {
      setLoading(false);
    }
  }

  const games: ScheduleGame[] =
    tab === 'headToHead'
      ? schedule.headToHead
      : tab === 'bills'
        ? schedule.bills
        : schedule.packers;

  return (
    <section className="border-t border-slate-800/80 py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-turf-400">
              <CalendarDays className="h-4 w-4" />
              Season Fixtures
            </div>
            <h2 className="mt-1 font-display text-2xl font-extrabold uppercase text-white sm:text-3xl">
              NFL Schedule
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="flex flex-wrap rounded-xl border border-slate-700/80 bg-navy-900 p-1">
              <button
                type="button"
                onClick={() => setTab('bills')}
                className={`rounded-lg px-3 py-2 text-xs font-bold uppercase tracking-wider transition-colors ${
                  tab === 'bills' ? 'bg-blue-700 text-white' : 'text-slate-300 hover:text-white'
                }`}
              >
                Buffalo Bills
              </button>
              <button
                type="button"
                onClick={() => setTab('packers')}
                className={`rounded-lg px-3 py-2 text-xs font-bold uppercase tracking-wider transition-colors ${
                  tab === 'packers'
                    ? 'bg-turf-900 text-emerald-200 ring-1 ring-turf-500/40'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                Green Bay Packers
              </button>
              <button
                type="button"
                onClick={() => setTab('headToHead')}
                className={`rounded-lg px-3 py-2 text-xs font-bold uppercase tracking-wider transition-colors ${
                  tab === 'headToHead' ? 'bg-turf-700 text-white' : 'text-slate-300 hover:text-white'
                }`}
              >
                Bills vs Packers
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

        {!schedule.available ? (
          <div className="editorial-card rounded-2xl p-5 sm:p-6">
            <div className="flex items-start gap-3 rounded-xl border border-slate-700 bg-navy-950/80 p-4 text-sm text-slate-200">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-turf-400" />
              <div>
                <h3 className="font-semibold text-white">Schedule Feed Unavailable</h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-300 sm:text-sm">
                  {schedule.message ||
                    'Configure SPORTRADAR_API_KEY to load live Buffalo Bills and Green Bay Packers season schedules.'}
                </p>
              </div>
            </div>
          </div>
        ) : games.length === 0 ? (
          <div className="editorial-card rounded-2xl p-6 text-sm text-slate-400">
            No scheduled games found for this filter.
          </div>
        ) : (
          <>
            {/* Mobile Card Layout */}
            <div className="grid gap-3 md:hidden">
              {games.map((g) => {
                const dt = g.scheduled ? new Date(g.scheduled) : null;
                const dateStr = dt && !Number.isNaN(dt.getTime()) ? dt.toLocaleDateString() : 'TBA';
                const timeStr =
                  dt && !Number.isNaN(dt.getTime())
                    ? dt.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })
                    : 'TBA';

                return (
                  <div key={g.id} className="editorial-card rounded-xl p-4">
                    <div className="flex items-center justify-between text-xs text-slate-400">
                      <span>
                        {dateStr} • {timeStr}
                      </span>
                      <span
                        className={`rounded-md px-2 py-0.5 text-[11px] font-bold uppercase ${
                          g.status === 'Live'
                            ? 'bg-turf-900 text-emerald-200'
                            : g.status === 'Final'
                              ? 'bg-slate-800 text-slate-200'
                              : 'bg-navy-800 text-blue-200'
                        }`}
                      >
                        {g.status}
                      </span>
                    </div>
                    <div className="mt-2 font-display text-lg font-bold uppercase text-white">
                      {g.awayTeam} @ {g.homeTeam}
                    </div>
                    <div className="mt-1 flex items-center justify-between text-xs text-slate-400">
                      <span>{g.stadium}</span>
                      <span className="font-mono font-bold text-white">
                        {g.awayScore != null && g.homeScore != null
                          ? `${g.awayScore} - ${g.homeScore}`
                          : '—'}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Desktop Table */}
            <div className="editorial-card hidden overflow-hidden rounded-2xl md:block">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-slate-800 bg-navy-950/70 text-xs uppercase tracking-wider text-slate-400">
                      <th className="px-4 py-3">Date &amp; Time</th>
                      <th className="px-4 py-3">Away Team</th>
                      <th className="px-4 py-3">Home Team</th>
                      <th className="px-4 py-3">Stadium</th>
                      <th className="px-4 py-3">Status</th>
                      <th className="px-4 py-3 text-right">Score</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/70">
                    {games.map((g) => {
                      const dt = g.scheduled ? new Date(g.scheduled) : null;
                      const dateStr = dt && !Number.isNaN(dt.getTime()) ? dt.toLocaleDateString() : 'TBA';
                      const timeStr =
                        dt && !Number.isNaN(dt.getTime())
                          ? dt.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })
                          : 'TBA';

                      return (
                        <tr key={g.id} className="hover:bg-navy-900/50">
                          <td className="whitespace-nowrap px-4 py-3">
                            <div className="font-medium text-white">{dateStr}</div>
                            <div className="text-xs text-slate-400">
                              {timeStr} {g.week ? `• ${g.week}` : ''}
                            </div>
                          </td>
                          <td className="px-4 py-3 font-semibold text-slate-200">
                            {g.awayTeam} <span className="text-xs text-slate-400">({g.awayAbbr})</span>
                          </td>
                          <td className="px-4 py-3 font-semibold text-white">
                            {g.homeTeam} <span className="text-xs text-slate-400">({g.homeAbbr})</span>
                          </td>
                          <td className="px-4 py-3 text-slate-300">{g.stadium}</td>
                          <td className="px-4 py-3">
                            <span
                              className={`inline-block rounded-md px-2.5 py-0.5 text-[11px] font-bold uppercase ${
                                g.status === 'Live'
                                  ? 'bg-turf-900 text-emerald-200'
                                  : g.status === 'Final'
                                    ? 'bg-slate-800 text-slate-200'
                                    : 'bg-navy-800 text-blue-200'
                              }`}
                            >
                              {g.status}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-right font-mono font-bold tabular-nums text-white">
                            {g.awayScore != null && g.homeScore != null
                              ? `${g.awayScore} - ${g.homeScore}`
                              : '—'}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
}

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
    <section className="border-t border-sky-200/80 py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-crimson-600">
              <CalendarDays className="h-4 w-4" />
              Season Fixtures
            </div>
            <h2 className="mt-1 font-display text-2xl font-extrabold uppercase text-navy-950 sm:text-3xl">
              NFL Schedule
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="flex flex-wrap rounded-xl border border-sky-200 bg-white p-1 shadow-sm">
              <button
                type="button"
                onClick={() => setTab('bills')}
                className={`rounded-lg px-3 py-2 text-xs font-bold uppercase tracking-wider transition-colors ${
                  tab === 'bills' ? 'bg-navy-700 text-white' : 'text-slate-600 hover:text-navy-950'
                }`}
              >
                Buffalo Bills
              </button>
              <button
                type="button"
                onClick={() => setTab('packers')}
                className={`rounded-lg px-3 py-2 text-xs font-bold uppercase tracking-wider transition-colors ${
                  tab === 'packers'
                    ? 'bg-skylight-600 text-white'
                    : 'text-slate-600 hover:text-navy-950'
                }`}
              >
                Green Bay Packers
              </button>
              <button
                type="button"
                onClick={() => setTab('headToHead')}
                className={`rounded-lg px-3 py-2 text-xs font-bold uppercase tracking-wider transition-colors ${
                  tab === 'headToHead'
                    ? 'bg-crimson-600 text-white'
                    : 'text-slate-600 hover:text-navy-950'
                }`}
              >
                Bills vs Packers
              </button>
            </div>

            <button
              type="button"
              onClick={() => void handleRefresh()}
              disabled={loading}
              className="inline-flex items-center gap-1.5 rounded-lg border border-sky-200 bg-white px-3 py-2 text-xs font-semibold text-navy-900 shadow-sm transition-colors hover:border-navy-700 disabled:opacity-60"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
              Refresh
            </button>
          </div>
        </div>

        {errorMsg && (
          <div className="mb-4 rounded-xl border border-crimson-500/40 bg-crimson-50 p-3.5 text-xs text-crimson-700">
            {errorMsg}
          </div>
        )}

        {!schedule.available ? (
          <div className="editorial-card rounded-2xl p-5 sm:p-6">
            <div className="flex items-start gap-3 rounded-xl border border-sky-200 bg-skylight-50 p-4 text-sm text-slate-700">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-crimson-600" />
              <div>
                <h3 className="font-bold text-navy-950">Schedule Feed Unavailable</h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm">
                  {schedule.message ||
                    'Configure SPORTRADAR_API_KEY to load live Buffalo Bills and Green Bay Packers season schedules.'}
                </p>
              </div>
            </div>
          </div>
        ) : games.length === 0 ? (
          <div className="editorial-card rounded-2xl p-6 text-sm text-slate-600">
            No scheduled games found for this filter.
          </div>
        ) : (
          <>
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
                    <div className="flex items-center justify-between text-xs text-slate-500">
                      <span>
                        {dateStr} • {timeStr}
                      </span>
                      <span
                        className={`rounded-md px-2 py-0.5 text-[11px] font-bold uppercase ${
                          g.status === 'Live'
                            ? 'bg-crimson-600 text-white'
                            : g.status === 'Final'
                              ? 'bg-skylight-100 text-navy-900'
                              : 'bg-blue-100 text-navy-700'
                        }`}
                      >
                        {g.status}
                      </span>
                    </div>
                    <div className="mt-2 font-display text-lg font-bold uppercase text-navy-950">
                      {g.awayTeam} @ {g.homeTeam}
                    </div>
                    <div className="mt-1 flex items-center justify-between text-xs text-slate-500">
                      <span>{g.stadium}</span>
                      <span className="font-mono font-bold text-navy-950">
                        {g.awayScore != null && g.homeScore != null
                          ? `${g.awayScore} - ${g.homeScore}`
                          : '—'}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="editorial-card hidden overflow-hidden rounded-2xl md:block">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-sky-200 bg-skylight-50 text-xs uppercase tracking-wider text-slate-600">
                      <th className="px-4 py-3">Date &amp; Time</th>
                      <th className="px-4 py-3">Away Team</th>
                      <th className="px-4 py-3">Home Team</th>
                      <th className="px-4 py-3">Stadium</th>
                      <th className="px-4 py-3">Status</th>
                      <th className="px-4 py-3 text-right">Score</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-sky-100">
                    {games.map((g) => {
                      const dt = g.scheduled ? new Date(g.scheduled) : null;
                      const dateStr = dt && !Number.isNaN(dt.getTime()) ? dt.toLocaleDateString() : 'TBA';
                      const timeStr =
                        dt && !Number.isNaN(dt.getTime())
                          ? dt.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })
                          : 'TBA';

                      return (
                        <tr key={g.id} className="hover:bg-skylight-50">
                          <td className="whitespace-nowrap px-4 py-3">
                            <div className="font-semibold text-navy-950">{dateStr}</div>
                            <div className="text-xs text-slate-500">
                              {timeStr} {g.week ? `• ${g.week}` : ''}
                            </div>
                          </td>
                          <td className="px-4 py-3 font-semibold text-slate-700">
                            {g.awayTeam} <span className="text-xs text-slate-500">({g.awayAbbr})</span>
                          </td>
                          <td className="px-4 py-3 font-semibold text-navy-950">
                            {g.homeTeam} <span className="text-xs text-slate-500">({g.homeAbbr})</span>
                          </td>
                          <td className="px-4 py-3 text-slate-600">{g.stadium}</td>
                          <td className="px-4 py-3">
                            <span
                              className={`inline-block rounded-md px-2.5 py-0.5 text-[11px] font-bold uppercase ${
                                g.status === 'Live'
                                  ? 'bg-crimson-600 text-white'
                                  : g.status === 'Final'
                                    ? 'bg-skylight-100 text-navy-900'
                                    : 'bg-blue-100 text-navy-700'
                              }`}
                            >
                              {g.status}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-right font-mono font-bold tabular-nums text-navy-950">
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

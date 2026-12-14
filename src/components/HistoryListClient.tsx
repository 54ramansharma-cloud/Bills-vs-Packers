'use client';

import React, { useState } from 'react';
import { ChevronDown, ChevronUp, History, Trophy } from 'lucide-react';
import type { HistoricalMatch } from '@/types/nfl';

export function HistoryListClient({
  matches,
  seriesSummary,
  limit,
}: {
  matches: HistoricalMatch[];
  seriesSummary: { totalGames: number; billsWins: number; packersWins: number; ties: number };
  limit?: number;
}) {
  const [expandedDate, setExpandedDate] = useState<string | null>(matches[0]?.matchDate || null);
  const visible = limit ? matches.slice(0, limit) : matches;
  const billsPct =
    seriesSummary.totalGames > 0
      ? Math.round((seriesSummary.billsWins / seriesSummary.totalGames) * 100)
      : 50;

  return (
    <section className="border-t border-sky-200/80 py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-crimson-600">
              <History className="h-4 w-4" />
              Verified Series History (1974–2026)
            </div>
            <h2 className="mt-1 font-display text-2xl font-extrabold uppercase text-navy-950 sm:text-3xl">
              Previous Match Results
            </h2>
          </div>

          <div className="flex items-center gap-2 rounded-xl border border-sky-200 bg-white px-4 py-2 text-xs shadow-sm">
            <Trophy className="h-4 w-4 text-crimson-600" />
            <span className="text-slate-600">
              All-Time:{' '}
              <strong className="text-navy-950">
                Bills {seriesSummary.billsWins} – {seriesSummary.packersWins} Packers
              </strong>
            </span>
          </div>
        </div>

        <div className="editorial-card mb-6 rounded-2xl p-5">
          <div className="mb-2 flex items-center justify-between text-xs font-bold uppercase tracking-wider">
            <span className="text-navy-700">Buffalo Bills ({seriesSummary.billsWins} Wins)</span>
            <span className="text-crimson-600">
              Green Bay Packers ({seriesSummary.packersWins} Wins)
            </span>
          </div>
          <div className="flex h-2.5 overflow-hidden rounded-full bg-skylight-100">
            <div className="bg-navy-700" style={{ width: `${billsPct}%` }} />
            <div className="bg-crimson-600" style={{ width: `${100 - billsPct}%` }} />
          </div>
        </div>

        <div className="space-y-3">
          {visible.map((m) => {
            const isOpen = expandedDate === m.matchDate;
            return (
              <div
                key={m.matchDate}
                className="editorial-card rounded-xl transition-colors hover:border-skylight-400"
              >
                <button
                  type="button"
                  onClick={() => setExpandedDate(isOpen ? null : m.matchDate)}
                  className="flex w-full flex-col items-start justify-between gap-3 p-4 text-left sm:flex-row sm:items-center"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <span className="font-mono font-bold text-navy-700">{m.matchDate}</span>
                      <span>• {m.week}</span>
                      <span>
                        • {m.stadium} ({m.location})
                      </span>
                    </div>
                    <div className="font-display text-lg font-bold uppercase text-navy-950 sm:text-xl">
                      {m.awayTeam} <span className="text-slate-400">@</span> {m.homeTeam}
                    </div>
                  </div>

                  <div className="flex items-center gap-4 self-end sm:self-center">
                    <div className="text-right">
                      <div className="font-display text-2xl font-extrabold tabular-nums text-navy-950">
                        {m.awayAbbr} {m.awayScore} – {m.homeScore} {m.homeAbbr}
                      </div>
                      <div className="text-[11px] font-bold uppercase tracking-wider text-skylight-600">
                        Winner: {m.winnerAbbr}
                      </div>
                    </div>
                    {isOpen ? (
                      <ChevronUp className="h-5 w-5 shrink-0 text-slate-400" />
                    ) : (
                      <ChevronDown className="h-5 w-5 shrink-0 text-slate-400" />
                    )}
                  </div>
                </button>

                {isOpen && (
                  <div className="border-t border-sky-100 px-4 pb-4 pt-3 text-xs sm:text-sm">
                    <p className="mb-3 leading-relaxed text-slate-700">{m.notes}</p>
                    <div className="mb-3 text-xs text-slate-500">
                      Broadcast: <span className="font-semibold text-navy-900">{m.broadcastNetwork}</span>{' '}
                      • Source: <span className="font-semibold text-navy-900">{m.sourceLabel}</span>
                    </div>

                    {m.quarterScores && (
                      <div className="rounded-lg border border-sky-200 bg-skylight-50 p-3">
                        <div className="grid grid-cols-6 gap-1 border-b border-sky-200 pb-1.5 text-center font-mono text-[11px] font-bold text-slate-500">
                          <div className="text-left">Team</div>
                          <div>Q1</div>
                          <div>Q2</div>
                          <div>Q3</div>
                          <div>Q4</div>
                          <div className="text-right">F</div>
                        </div>
                        <div className="grid grid-cols-6 gap-1 border-b border-sky-100 py-1.5 text-center font-mono text-xs tabular-nums">
                          <div className="text-left font-sans font-bold text-navy-950">
                            {m.awayAbbr}
                          </div>
                          {m.quarterScores.away.map((pts, i) => (
                            <div key={i} className="text-slate-700">
                              {pts}
                            </div>
                          ))}
                          <div className="text-right font-bold text-navy-700">{m.awayScore}</div>
                        </div>
                        <div className="grid grid-cols-6 gap-1 pt-1.5 text-center font-mono text-xs tabular-nums">
                          <div className="text-left font-sans font-bold text-navy-950">
                            {m.homeAbbr}
                          </div>
                          {m.quarterScores.home.map((pts, i) => (
                            <div key={i} className="text-slate-700">
                              {pts}
                            </div>
                          ))}
                          <div className="text-right font-bold text-crimson-600">{m.homeScore}</div>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

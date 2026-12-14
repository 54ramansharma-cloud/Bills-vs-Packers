'use client';

import React from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { BarChart3, Info } from 'lucide-react';
import type { HistoricalMatch, PlayersResponse } from '@/types/nfl';

export function TeamComparisonClient({
  playersData,
  historicalMatches,
}: {
  playersData: PlayersResponse;
  historicalMatches: HistoricalMatch[];
}) {
  const bufSeason = playersData.teams?.BUF?.teamStats || null;
  const gbSeason = playersData.teams?.GB?.teamStats || null;
  const hasLive = Boolean(bufSeason && gbSeason);
  const verifiedBox = historicalMatches.find((m) => m.teamStats != null) || null;

  const rows = hasLive
    ? [
        { label: 'Team Record', bills: bufSeason?.record ?? 'N/A', packers: gbSeason?.record ?? 'N/A' },
        {
          label: 'Total Points',
          bills: bufSeason?.totalPoints ?? 'N/A',
          packers: gbSeason?.totalPoints ?? 'N/A',
          bNum: bufSeason?.totalPoints,
          gNum: gbSeason?.totalPoints,
        },
        {
          label: 'Passing Yards',
          bills: bufSeason?.passingYards ?? 'N/A',
          packers: gbSeason?.passingYards ?? 'N/A',
          bNum: bufSeason?.passingYards,
          gNum: gbSeason?.passingYards,
        },
        {
          label: 'Rushing Yards',
          bills: bufSeason?.rushingYards ?? 'N/A',
          packers: gbSeason?.rushingYards ?? 'N/A',
          bNum: bufSeason?.rushingYards,
          gNum: gbSeason?.rushingYards,
        },
        {
          label: 'Total Offensive Yards',
          bills: bufSeason?.totalOffensiveYards ?? 'N/A',
          packers: gbSeason?.totalOffensiveYards ?? 'N/A',
          bNum: bufSeason?.totalOffensiveYards,
          gNum: gbSeason?.totalOffensiveYards,
        },
        {
          label: 'Defensive Sacks',
          bills: bufSeason?.sacks ?? 'N/A',
          packers: gbSeason?.sacks ?? 'N/A',
          bNum: bufSeason?.sacks,
          gNum: gbSeason?.sacks,
        },
        {
          label: 'Turnovers',
          bills: bufSeason?.turnovers ?? 'N/A',
          packers: gbSeason?.turnovers ?? 'N/A',
          bNum: bufSeason?.turnovers,
          gNum: gbSeason?.turnovers,
        },
        {
          label: 'Third-Down Efficiency',
          bills: bufSeason?.thirdDownDisplay ?? 'N/A',
          packers: gbSeason?.thirdDownDisplay ?? 'N/A',
        },
      ]
    : verifiedBox?.teamStats
      ? (() => {
          const bStats =
            verifiedBox.homeAbbr === 'BUF' ? verifiedBox.teamStats.home : verifiedBox.teamStats.away;
          const gStats =
            verifiedBox.homeAbbr === 'GB' ? verifiedBox.teamStats.home : verifiedBox.teamStats.away;
          const bPts = verifiedBox.homeAbbr === 'BUF' ? verifiedBox.homeScore : verifiedBox.awayScore;
          const gPts = verifiedBox.homeAbbr === 'GB' ? verifiedBox.homeScore : verifiedBox.awayScore;
          return [
            { label: 'Total Points (Game)', bills: bPts, packers: gPts, bNum: bPts, gNum: gPts },
            {
              label: 'Passing Yards (Net)',
              bills: bStats.passingYards,
              packers: gStats.passingYards,
              bNum: bStats.passingYards,
              gNum: gStats.passingYards,
            },
            {
              label: 'Rushing Yards',
              bills: bStats.rushingYards,
              packers: gStats.rushingYards,
              bNum: bStats.rushingYards,
              gNum: gStats.rushingYards,
            },
            {
              label: 'Total Offensive Yards',
              bills: bStats.totalYards,
              packers: gStats.totalYards,
              bNum: bStats.totalYards,
              gNum: gStats.totalYards,
            },
            {
              label: 'Turnovers',
              bills: bStats.turnovers,
              packers: gStats.turnovers,
              bNum: bStats.turnovers,
              gNum: gStats.turnovers,
            },
            { label: 'Third-Down Conversions', bills: bStats.thirdDown, packers: gStats.thirdDown },
          ];
        })()
      : [];

  const chartData = rows
    .filter((r) => typeof r.bNum === 'number' && typeof r.gNum === 'number' && r.label.includes('Yards'))
    .map((r) => ({
      metric: r.label.replace(' (Net)', '').replace(' Offensive', ''),
      Bills: r.bNum as number,
      Packers: r.gNum as number,
    }));

  return (
    <section className="border-t border-slate-800/80 py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-turf-400">
              <BarChart3 className="h-4 w-4" />
              Head-to-Head Metrics
            </div>
            <h2 className="mt-1 font-display text-2xl font-extrabold uppercase text-white sm:text-3xl">
              Team Comparison
            </h2>
          </div>

          <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-navy-900 px-3 py-1.5 text-xs text-slate-300">
            <Info className="h-3.5 w-3.5 text-turf-400" />
            {hasLive
              ? 'Source: Live Authorized NFL API'
              : verifiedBox
                ? `Source: Verified Box Score (${verifiedBox.matchDate})`
                : 'Awaiting NFL API'}
          </span>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="editorial-card rounded-2xl p-5 sm:p-6">
            <div className="mb-4 flex items-center justify-between text-xs font-bold uppercase tracking-wider">
              <span className="text-blue-300">Buffalo Bills (BUF)</span>
              <span className="text-emerald-300">Green Bay Packers (GB)</span>
            </div>

            <div className="space-y-4">
              {rows.map((row) => {
                const total =
                  typeof row.bNum === 'number' && typeof row.gNum === 'number' && row.bNum + row.gNum > 0
                    ? row.bNum + row.gNum
                    : null;
                const bPct = total ? Math.round(((row.bNum as number) / total) * 100) : 50;

                return (
                  <div key={row.label} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs sm:text-sm">
                      <span className="font-mono font-bold tabular-nums text-white">{row.bills}</span>
                      <span className="font-medium text-slate-300">{row.label}</span>
                      <span className="font-mono font-bold tabular-nums text-emerald-300">
                        {row.packers}
                      </span>
                    </div>
                    {total != null && (
                      <div className="flex h-2 overflow-hidden rounded-full bg-navy-950">
                        <div className="bg-blue-600" style={{ width: `${bPct}%` }} />
                        <div className="bg-turf-500" style={{ width: `${100 - bPct}%` }} />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="editorial-card flex flex-col rounded-2xl p-5 sm:p-6">
            <h3 className="font-display text-xl font-bold uppercase text-white">
              Offensive Yardage Comparison
            </h3>
            <p className="mt-1 text-xs text-slate-400">
              {hasLive
                ? 'Live season yardage from authorized NFL API'
                : `Verified game yardage from ${verifiedBox?.matchDate}`}
            </p>
            <div className="mt-4 h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 10, right: 16, left: 0, bottom: 8 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                  <XAxis dataKey="metric" stroke="#94a3b8" fontSize={12} />
                  <YAxis stroke="#94a3b8" fontSize={12} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#0a1120',
                      borderColor: '#334155',
                      borderRadius: '0.75rem',
                      color: '#f8fafc',
                    }}
                  />
                  <Legend />
                  <Bar dataKey="Bills" fill="#2563EB" radius={[6, 6, 0, 0]} />
                  <Bar dataKey="Packers" fill="#10B981" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

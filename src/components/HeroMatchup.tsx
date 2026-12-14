import React from 'react';
import Link from 'next/link';
import { AlertCircle, Calendar, Clock, MapPin, Radio, Tv } from 'lucide-react';
import type { MatchCenterResponse } from '@/types/nfl';
import { TeamLogo } from './TeamLogo';

function formatKickoff(iso: string | null) {
  if (!iso) return 'Kickoff TBA';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    timeZoneName: 'short',
  });
}

export function HeroMatchup({ matchCenter }: { matchCenter: MatchCenterResponse }) {
  const liveMatch = matchCenter.match;
  const hist = matchCenter.latestVerifiedHistorical;

  const statusLabel = liveMatch
    ? liveMatch.status
    : hist
      ? 'Final (Verified Archive)'
      : 'Unavailable';

  const statusClasses =
    liveMatch?.status === 'Live'
      ? 'border-turf-400/50 bg-turf-900 text-emerald-200'
      : liveMatch?.status === 'Final' || hist
        ? 'border-turf-500/40 bg-turf-950 text-emerald-300'
        : 'border-slate-600 bg-navy-900 text-slate-300';

  const awayIsBills = liveMatch ? liveMatch.awayTeam.abbr === 'BUF' : hist.awayAbbr === 'BUF';
  const billsScore = liveMatch
    ? awayIsBills
      ? liveMatch.awayTeam.score
      : liveMatch.homeTeam.score
    : hist.awayAbbr === 'BUF'
      ? hist.awayScore
      : hist.homeScore;

  const packersScore = liveMatch
    ? awayIsBills
      ? liveMatch.homeTeam.score
      : liveMatch.awayTeam.score
    : hist.homeAbbr === 'GB'
      ? hist.homeScore
      : hist.awayScore;

  return (
    <section className="editorial-band border-b border-slate-800/80 py-8 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2 rounded-md border border-slate-700/80 bg-navy-900 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-slate-300">
            <span className="h-2 w-2 rounded-full bg-turf-400" />
            AFC East vs NFC North Matchup Desk
          </div>
          <span
            className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1 text-xs font-semibold uppercase tracking-wider ${statusClasses}`}
          >
            {liveMatch?.status === 'Live' && <Radio className="h-3.5 w-3.5 text-turf-400" />}
            Status: {statusLabel}
          </span>
        </div>

        <div className="editorial-card rounded-2xl p-5 sm:p-8">
          <div className="border-b border-slate-800/80 pb-5 text-center">
            <h1 className="font-display text-3xl font-extrabold uppercase tracking-tight text-white sm:text-4xl lg:text-5xl">
              Bills vs Packers
            </h1>
            <p className="mt-1.5 text-sm text-slate-300 sm:text-base">
              Buffalo Bills vs Green Bay Packers — Match Center, Verified Statistics &amp; Editorial Coverage
            </p>
          </div>

          <div className="mt-6 grid items-center gap-5 md:grid-cols-3">
            <Link
              href="/buffalo-bills"
              className="group flex flex-col items-center rounded-xl border border-slate-700/70 bg-navy-950/80 p-5 text-center transition-colors hover:border-blue-500/60"
            >
              <TeamLogo team="BUF" size="lg" />
              <h2 className="mt-3 font-display text-xl font-bold uppercase tracking-wide text-white group-hover:text-blue-300 sm:text-2xl">
                Buffalo Bills
              </h2>
              <span className="text-xs font-medium uppercase tracking-widest text-slate-400">
                AFC East • BUF
              </span>
              {liveMatch && awayIsBills && liveMatch.awayTeam.record && (
                <span className="mt-1 font-mono text-xs text-slate-300">
                  Record: {liveMatch.awayTeam.record}
                </span>
              )}
            </Link>

            <div className="editorial-subcard flex flex-col items-center justify-center rounded-xl px-4 py-5 text-center">
              {billsScore != null && packersScore != null ? (
                <>
                  <div className="flex items-center gap-4 font-display text-4xl font-extrabold tabular-nums text-white sm:text-5xl">
                    <span>{billsScore}</span>
                    <span className="text-xl text-slate-500">–</span>
                    <span className="text-emerald-300">{packersScore}</span>
                  </div>
                  <div className="mt-1.5 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-widest text-slate-400">
                    <span>BUF</span>
                    <span className="text-slate-600">|</span>
                    <span>GB</span>
                  </div>
                </>
              ) : (
                <div className="font-display text-3xl font-bold uppercase text-slate-200">VS</div>
              )}

              {liveMatch?.quarter != null && (
                <div className="mt-3 inline-flex items-center gap-1.5 rounded-md border border-turf-500/40 bg-turf-950 px-2.5 py-1 font-mono text-xs font-semibold text-emerald-200">
                  <Clock className="h-3.5 w-3.5" />
                  Q{liveMatch.quarter} {liveMatch.clock ? `• ${liveMatch.clock}` : ''}
                </div>
              )}

              <div className="mt-4 space-y-1.5 text-xs text-slate-300">
                <div className="flex items-center justify-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 shrink-0 text-turf-400" />
                  <span>
                    {liveMatch
                      ? formatKickoff(liveMatch.scheduled)
                      : `${hist.matchDate} (${hist.week})`}
                  </span>
                </div>
                <div className="flex items-center justify-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-turf-400" />
                  <span>
                    {liveMatch?.stadium || hist.stadium} ({liveMatch?.location || hist.location})
                  </span>
                </div>
                {(liveMatch?.broadcastNetwork || hist.broadcastNetwork) && (
                  <div className="flex items-center justify-center gap-1.5">
                    <Tv className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                    <span>{liveMatch?.broadcastNetwork || hist.broadcastNetwork}</span>
                  </div>
                )}
              </div>
            </div>

            <Link
              href="/green-bay-packers"
              className="group flex flex-col items-center rounded-xl border border-slate-700/70 bg-navy-950/80 p-5 text-center transition-colors hover:border-turf-400/60"
            >
              <TeamLogo team="GB" size="lg" />
              <h2 className="mt-3 font-display text-xl font-bold uppercase tracking-wide text-white group-hover:text-emerald-300 sm:text-2xl">
                Green Bay Packers
              </h2>
              <span className="text-xs font-medium uppercase tracking-widest text-slate-400">
                NFC North • GB
              </span>
              {liveMatch && awayIsBills && liveMatch.homeTeam.record && (
                <span className="mt-1 font-mono text-xs text-slate-300">
                  Record: {liveMatch.homeTeam.record}
                </span>
              )}
            </Link>
          </div>

          {!matchCenter.available && (
            <div className="mt-6 flex flex-col items-start justify-between gap-3 rounded-xl border border-slate-700 bg-navy-950/90 p-4 text-xs text-slate-300 sm:flex-row sm:items-center">
              <div className="flex items-start gap-2.5">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-turf-400" />
                <div>
                  <strong className="text-white">Live API Status:</strong> {matchCenter.message}{' '}
                  Showing verified historical reference ({hist.matchDate}: {hist.homeTeam}{' '}
                  {hist.homeScore} – {hist.awayTeam} {hist.awayScore}).
                </div>
              </div>
              <Link
                href="/match-results"
                className="shrink-0 rounded-lg border border-turf-500/40 bg-turf-950 px-3 py-1.5 font-semibold text-emerald-200 transition-colors hover:bg-turf-900"
              >
                Match Results
              </Link>
            </div>
          )}

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/live-score"
              className="rounded-lg bg-turf-700 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-turf-500 hover:text-navy-950"
            >
              Open Live Match Center
            </Link>
            <Link
              href="/match-preview"
              className="rounded-lg border border-slate-700 bg-navy-900 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-slate-200 transition-colors hover:border-slate-500 hover:text-white"
            >
              Match Preview
            </Link>
            <Link
              href="/player-statistics"
              className="rounded-lg border border-slate-700 bg-navy-900 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-slate-200 transition-colors hover:border-slate-500 hover:text-white"
            >
              Player Statistics
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

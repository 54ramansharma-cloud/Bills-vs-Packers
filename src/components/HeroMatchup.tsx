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
      ? 'border-crimson-500 bg-crimson-600 text-white'
      : liveMatch?.status === 'Final' || hist
        ? 'border-skylight-400 bg-skylight-500/20 text-sky-100'
        : 'border-sky-300/40 bg-navy-800 text-sky-100';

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
    <section className="editorial-band border-b border-sky-200 py-8 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2 rounded-md border border-skylight-400/40 bg-navy-900/90 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-sky-100">
            <span className="h-2 w-2 rounded-full bg-crimson-500" />
            AFC East vs NFC North Matchup Desk
          </div>
          <span
            className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1 text-xs font-bold uppercase tracking-wider ${statusClasses}`}
          >
            {liveMatch?.status === 'Live' && <Radio className="h-3.5 w-3.5 text-white" />}
            Status: {statusLabel}
          </span>
        </div>

        <div className="rounded-2xl border border-sky-200/80 bg-white p-5 text-slate-900 shadow-hero sm:p-8">
          <div className="border-b border-sky-100 pb-5 text-center">
            <h1 className="font-display text-3xl font-extrabold uppercase tracking-tight text-navy-950 sm:text-4xl lg:text-5xl">
              Bills <span className="text-crimson-600">vs</span> Packers
            </h1>
            <p className="mt-1.5 text-sm text-slate-600 sm:text-base">
              Buffalo Bills vs Green Bay Packers — Match Center, Verified Statistics &amp; Editorial Coverage
            </p>
          </div>

          <div className="mt-6 grid items-center gap-5 md:grid-cols-3">
            <Link
              href="/buffalo-bills"
              className="group flex flex-col items-center rounded-xl border border-blue-200 bg-skylight-50 p-5 text-center transition-colors hover:border-navy-700 hover:bg-sky-100/70"
            >
              <TeamLogo team="BUF" size="lg" />
              <h2 className="mt-3 font-display text-xl font-bold uppercase tracking-wide text-navy-950 group-hover:text-navy-700 sm:text-2xl">
                Buffalo Bills
              </h2>
              <span className="text-xs font-semibold uppercase tracking-widest text-slate-500">
                AFC East • BUF
              </span>
              {liveMatch && awayIsBills && liveMatch.awayTeam.record && (
                <span className="mt-1 font-mono text-xs font-semibold text-navy-700">
                  Record: {liveMatch.awayTeam.record}
                </span>
              )}
            </Link>

            <div className="flex flex-col items-center justify-center rounded-xl border border-sky-200 bg-navy-950 px-4 py-5 text-center text-white shadow-sm">
              {billsScore != null && packersScore != null ? (
                <>
                  <div className="flex items-center gap-4 font-display text-4xl font-extrabold tabular-nums text-white sm:text-5xl">
                    <span>{billsScore}</span>
                    <span className="text-xl text-skylight-400">–</span>
                    <span className="text-skylight-400">{packersScore}</span>
                  </div>
                  <div className="mt-1.5 flex items-center gap-3 text-[11px] font-bold uppercase tracking-widest text-sky-200">
                    <span>BUF</span>
                    <span className="text-navy-700">|</span>
                    <span>GB</span>
                  </div>
                </>
              ) : (
                <div className="font-display text-3xl font-bold uppercase text-white">VS</div>
              )}

              {liveMatch?.quarter != null && (
                <div className="mt-3 inline-flex items-center gap-1.5 rounded-md bg-crimson-600 px-2.5 py-1 font-mono text-xs font-semibold text-white">
                  <Clock className="h-3.5 w-3.5" />
                  Q{liveMatch.quarter} {liveMatch.clock ? `• ${liveMatch.clock}` : ''}
                </div>
              )}

              <div className="mt-4 space-y-1.5 text-xs text-sky-100">
                <div className="flex items-center justify-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 shrink-0 text-crimson-500" />
                  <span>
                    {liveMatch
                      ? formatKickoff(liveMatch.scheduled)
                      : `${hist.matchDate} (${hist.week})`}
                  </span>
                </div>
                <div className="flex items-center justify-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-skylight-400" />
                  <span>
                    {liveMatch?.stadium || hist.stadium} ({liveMatch?.location || hist.location})
                  </span>
                </div>
                {(liveMatch?.broadcastNetwork || hist.broadcastNetwork) && (
                  <div className="flex items-center justify-center gap-1.5">
                    <Tv className="h-3.5 w-3.5 shrink-0 text-skylight-400" />
                    <span>{liveMatch?.broadcastNetwork || hist.broadcastNetwork}</span>
                  </div>
                )}
              </div>
            </div>

            <Link
              href="/green-bay-packers"
              className="group flex flex-col items-center rounded-xl border border-sky-200 bg-skylight-50 p-5 text-center transition-colors hover:border-skylight-600 hover:bg-sky-100/70"
            >
              <TeamLogo team="GB" size="lg" />
              <h2 className="mt-3 font-display text-xl font-bold uppercase tracking-wide text-navy-950 group-hover:text-skylight-600 sm:text-2xl">
                Green Bay Packers
              </h2>
              <span className="text-xs font-semibold uppercase tracking-widest text-slate-500">
                NFC North • GB
              </span>
              {liveMatch && awayIsBills && liveMatch.homeTeam.record && (
                <span className="mt-1 font-mono text-xs font-semibold text-skylight-600">
                  Record: {liveMatch.homeTeam.record}
                </span>
              )}
            </Link>
          </div>

          {!matchCenter.available && (
            <div className="mt-6 flex flex-col items-start justify-between gap-3 rounded-xl border border-sky-200 bg-skylight-50 p-4 text-xs text-slate-700 sm:flex-row sm:items-center">
              <div className="flex items-start gap-2.5">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-crimson-600" />
                <div>
                  <strong className="text-navy-950">Live API Status:</strong> {matchCenter.message}{' '}
                  Showing verified historical reference ({hist.matchDate}: {hist.homeTeam}{' '}
                  {hist.homeScore} – {hist.awayTeam} {hist.awayScore}).
                </div>
              </div>
              <Link
                href="/match-results"
                className="shrink-0 rounded-lg bg-navy-900 px-3 py-1.5 font-semibold text-white transition-colors hover:bg-navy-700"
              >
                Match Results
              </Link>
            </div>
          )}

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/live-score"
              className="rounded-lg bg-crimson-600 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-sm transition-colors hover:bg-crimson-700"
            >
              Open Live Match Center
            </Link>
            <Link
              href="/match-preview"
              className="rounded-lg bg-navy-700 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-navy-900"
            >
              Match Preview
            </Link>
            <Link
              href="/player-statistics"
              className="rounded-lg border border-sky-300 bg-skylight-50 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-navy-900 transition-colors hover:bg-sky-100"
            >
              Player Statistics
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

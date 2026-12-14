import type { Metadata } from 'next';
import Link from 'next/link';
import { buildPageMetadata } from '@/lib/seo';
import { getMatchupCenterData, getPlayersAndComparisonData } from '@/lib/nfl-api';
import { getStadiumWeather } from '@/lib/weather';
import { ARTICLES, HISTORICAL_MATCHES } from '@/lib/verified-content';
import { PageHeader } from '@/components/PageHeader';
import { TeamComparisonClient } from '@/components/TeamComparisonClient';
import { StadiumWeatherClient } from '@/components/StadiumWeatherClient';
import { BroadcastSection } from '@/components/BroadcastSection';
import { NewsGridClient } from '@/components/NewsGridClient';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = buildPageMetadata({
  title: 'Bills vs Packers Match Preview | Scouting, Weather & Where to Watch',
  description:
    'Buffalo Bills vs Green Bay Packers match preview with team comparison metrics, Lambeau Field weather conditions, and verified TV/streaming details.',
  path: '/match-preview',
});

export default async function MatchPreviewPage() {
  const [matchCenter, playersData, lambeauWeather, highmarkWeather] = await Promise.all([
    getMatchupCenterData(),
    getPlayersAndComparisonData(),
    getStadiumWeather('lambeau'),
    getStadiumWeather('highmark'),
  ]);

  return (
    <>
      <PageHeader
        eyebrow="Pre-Game Breakdown"
        title="Bills vs Packers Match Preview"
        description="Tactical matchup overview, offensive and defensive comparisons, live stadium weather, and official broadcast coverage."
        path="/match-preview"
        breadcrumbItems={[{ name: 'Home', href: '/' }, { name: 'Match Preview' }]}
      />

      <section className="py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="editorial-card grid gap-6 rounded-2xl p-6 lg:grid-cols-2 lg:p-8">
            <div>
              <h2 className="font-display text-2xl font-bold uppercase text-white">
                Matchup Storylines: Josh Allen vs Jordan Love
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                Whenever the Buffalo Bills and Green Bay Packers meet across conferences, the spotlight
                centers on quarterback playmaking—Josh Allen&apos;s dual-threat aggression alongside
                James Cook and Dalton Kincaid versus Jordan Love&apos;s play-action timing at Lambeau
                Field.
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <Link
                  href="/player-statistics"
                  className="rounded-lg bg-turf-700 px-4 py-2 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-turf-500 hover:text-navy-950"
                >
                  Inspect Player Stats
                </Link>
                <Link
                  href="/match-results"
                  className="rounded-lg border border-slate-700 bg-navy-900 px-4 py-2 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:border-slate-500"
                >
                  All-Time Series (10–5 BUF)
                </Link>
              </div>
            </div>
            <div className="rounded-xl border border-slate-800 bg-navy-950/80 p-5 text-sm text-slate-300">
              <h3 className="font-display text-lg font-bold uppercase text-emerald-300">
                Latest Verified Meeting Context
              </h3>
              <p className="mt-2 leading-relaxed">
                {matchCenter.latestVerifiedHistorical.notes}
              </p>
              <p className="mt-3 text-xs text-slate-400">
                Date: {matchCenter.latestVerifiedHistorical.matchDate} •{' '}
                {matchCenter.latestVerifiedHistorical.stadium}
              </p>
            </div>
          </div>
        </div>
      </section>

      <TeamComparisonClient playersData={playersData} historicalMatches={HISTORICAL_MATCHES} />
      <StadiumWeatherClient initialLambeau={lambeauWeather} initialHighmark={highmarkWeather} />
      <BroadcastSection matchCenter={matchCenter} />
      <NewsGridClient articles={ARTICLES.slice(0, 3)} categories={[]} showControls={false} title="Related Match Articles" />
    </>
  );
}

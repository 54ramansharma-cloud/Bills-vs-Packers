import type { Metadata } from 'next';
import Link from 'next/link';
import { buildPageMetadata, sportsEventJsonLd, webPageJsonLd } from '@/lib/seo';
import {
  getMatchupCenterData,
  getPlayersAndComparisonData,
  getSchedulesData,
} from '@/lib/nfl-api';
import { getStadiumWeather } from '@/lib/weather';
import {
  ARTICLE_CATEGORIES,
  ARTICLES,
  getSeriesSummary,
  HISTORICAL_MATCHES,
} from '@/lib/verified-content';
import { JsonLd } from '@/components/JsonLd';
import { HeroMatchup } from '@/components/HeroMatchup';
import { LiveMatchCenterClient } from '@/components/LiveMatchCenterClient';
import { TeamComparisonClient } from '@/components/TeamComparisonClient';
import { PlayerStatsClient } from '@/components/PlayerStatsClient';
import { ScheduleClient } from '@/components/ScheduleClient';
import { HistoryListClient } from '@/components/HistoryListClient';
import { StadiumWeatherClient } from '@/components/StadiumWeatherClient';
import { BroadcastSection } from '@/components/BroadcastSection';
import { NewsGridClient } from '@/components/NewsGridClient';
import { NativeAdBlock } from '@/components/NativeAdBlock';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = buildPageMetadata({
  title: 'Bills vs Packers | Buffalo Bills vs Green Bay Packers Live Score, Stats & News',
  description:
    'Bills vs Packers live match center, Buffalo Bills vs Green Bay Packers scores, Josh Allen and Jordan Love stats, NFL schedule, Lambeau Field weather, and verified news.',
  path: '/',
});

export default async function HomePage() {
  const [matchCenter, playersData, schedule, lambeauWeather, highmarkWeather] =
    await Promise.all([
      getMatchupCenterData(),
      getPlayersAndComparisonData(),
      getSchedulesData(),
      getStadiumWeather('lambeau'),
      getStadiumWeather('highmark'),
    ]);

  const seriesSummary = getSeriesSummary();
  const eventSchema = sportsEventJsonLd(matchCenter.match);

  return (
    <>
      <JsonLd
        data={webPageJsonLd(
          'Bills vs Packers | Buffalo Bills vs Green Bay Packers Portal',
          'Live match information, player statistics, schedules, and verified NFL coverage for Buffalo Bills vs Green Bay Packers.',
          '/',
        )}
      />
      {eventSchema && <JsonLd data={eventSchema} />}

      <HeroMatchup matchCenter={matchCenter} />

      <LiveMatchCenterClient initialData={matchCenter} />

      <TeamComparisonClient
        playersData={playersData}
        historicalMatches={HISTORICAL_MATCHES}
      />

      <NativeAdBlock />

      <PlayerStatsClient playersData={playersData} />

      <ScheduleClient schedule={schedule} defaultTab="bills" />

      <HistoryListClient
        matches={HISTORICAL_MATCHES}
        seriesSummary={seriesSummary}
        limit={6}
      />
      <div className="mx-auto -mt-4 mb-10 max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <Link
          href="/match-results"
          className="inline-block rounded-lg bg-navy-700 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-crimson-600"
        >
          View All {HISTORICAL_MATCHES.length} Historical Match Results
        </Link>
      </div>

      <StadiumWeatherClient
        initialLambeau={lambeauWeather}
        initialHighmark={highmarkWeather}
      />

      <BroadcastSection matchCenter={matchCenter} />

      <NewsGridClient
        articles={ARTICLES}
        categories={ARTICLE_CATEGORIES}
        showControls={true}
        title="Recent NFL News & Related Coverage"
      />
    </>
  );
}

import type { Metadata } from 'next';
import Link from 'next/link';
import { buildPageMetadata, faqPageJsonLd, sportsEventJsonLd, webPageJsonLd } from '@/lib/seo';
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
    'Bills vs Packers 40-37 recap, live match center, Josh Allen and Jordan Love stats, NFL schedule, Lambeau Field weather, and verified NFL coverage.',
  path: '/',
  absoluteTitle: true,
});

const MATCHUP_FAQS = [
  {
    question: 'What was the final score of Bills vs Packers on December 13, 2026?',
    answer:
      'The Buffalo Bills defeated the Green Bay Packers 40–37 at Lambeau Field on Sunday Night Football (quarter scores: BUF 7-6-14-13, GB 3-20-7-7). Josh Allen scored the game-winning 1-yard QB sneak with 21 seconds remaining.',
  },
  {
    question: 'What is the all-time head-to-head record between the Bills and Packers?',
    answer:
      'Across 15 regular-season NFL meetings from 1974 through December 2026, the Buffalo Bills lead the all-time series 11–4 over the Green Bay Packers.',
  },
  {
    question: 'What is Tucker Kraft’s injury update after the Bills vs Packers game?',
    answer:
      'Green Bay Packers tight end Tucker Kraft exited in the first half with a left-knee injury after recording 4 catches for 47 yards. Although his ACL remained intact, Green Bay placed Kraft on Injured Reserve on December 16, 2026, with a season-ending MCL tear requiring surgery.',
  },
  {
    question: 'When do the Buffalo Bills and Green Bay Packers play in Week 15?',
    answer:
      'In Week 15 of the 2026 NFL season, the Chicago Bears (12–2) defeated the Buffalo Bills (11–3) 14–9 on Saturday, December 19 at Highmark Stadium, while the Green Bay Packers (7–6) host the Miami Dolphins today, Sunday, December 20, 2026 at 1:00 PM ET at Lambeau Field with Josh Jacobs and Micah Parsons cleared to play.',
  },
];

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
  const faqSchema = faqPageJsonLd(MATCHUP_FAQS);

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
      {faqSchema && <JsonLd data={faqSchema} />}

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

      <section className="border-t border-sky-200/80 py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-extrabold uppercase text-navy-950 sm:text-3xl">
            Bills vs Packers Quick Facts &amp; FAQ
          </h2>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {MATCHUP_FAQS.map((faq) => (
              <div key={faq.question} className="editorial-card rounded-xl p-5">
                <h3 className="font-display text-lg font-bold text-navy-950">{faq.question}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

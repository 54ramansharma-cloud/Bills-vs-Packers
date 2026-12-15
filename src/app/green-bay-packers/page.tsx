import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';
import { getPlayersAndComparisonData, getSchedulesData } from '@/lib/nfl-api';
import { getStadiumWeather } from '@/lib/weather';
import { ARTICLES } from '@/lib/verified-content';
import { PageHeader } from '@/components/PageHeader';
import { TeamLogo } from '@/components/TeamLogo';
import { PlayerStatsClient } from '@/components/PlayerStatsClient';
import { ScheduleClient } from '@/components/ScheduleClient';
import { StadiumWeatherClient } from '@/components/StadiumWeatherClient';
import { NewsGridClient } from '@/components/NewsGridClient';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = buildPageMetadata({
  title: 'Green Bay Packers Hub | Jordan Love, Tucker Kraft, Lambeau Field & News',
  description:
    'Green Bay Packers NFL team hub featuring Jordan Love and Tucker Kraft updates, active Packers roster, Lambeau Field weather, 2026 schedule, and verified news.',
  keywords: [
    'green bay packers',
    'bills vs packers',
    'jordan love stats',
    'tucker kraft',
    'lambeau field',
    'packers schedule',
  ],
  path: '/green-bay-packers',
});

export default async function GreenBayPackersPage() {
  const [playersData, schedule, lambeauWeather, highmarkWeather] = await Promise.all([
    getPlayersAndComparisonData(),
    getSchedulesData(),
    getStadiumWeather('lambeau'),
    getStadiumWeather('highmark'),
  ]);

  const packersArticles = ARTICLES.filter(
    (a) => a.category === 'Green Bay Packers' || a.category === 'Match Recaps' || a.category === 'Player Reports',
  );

  return (
    <>
      <PageHeader
        eyebrow="NFC North • Green Bay, WI"
        title="Green Bay Packers"
        description="Packers active roster statistics, Jordan Love telemetry, Lambeau Field weather, season schedule, and verified coverage."
        path="/green-bay-packers"
        breadcrumbItems={[{ name: 'Home', href: '/' }, { name: 'Green Bay Packers' }]}
      />

      <section className="py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="editorial-card flex flex-col items-start gap-6 rounded-2xl p-6 sm:flex-row sm:items-center">
            <TeamLogo team="GB" size="lg" />
            <div>
              <h2 className="font-display text-2xl font-bold uppercase text-navy-950">
                Green Bay Packers Team Profile
              </h2>
              <p className="mt-2 max-w-3xl text-sm text-slate-600">
                Representing the NFC North at historic Lambeau Field (81,441 capacity), Green Bay (7–6)
                fell 40–37 to Buffalo in Week 14 Sunday Night Football on December 13, 2026 and hosts the
                Miami Dolphins in Week 15 on December 20, 2026 (1:00 PM ET / 12:00 PM CT).
              </p>
            </div>
          </div>
        </div>
      </section>

      <PlayerStatsClient playersData={playersData} defaultTeam="GB" />
      <ScheduleClient schedule={schedule} defaultTab="packers" />
      <StadiumWeatherClient initialLambeau={lambeauWeather} initialHighmark={highmarkWeather} />
      <NewsGridClient articles={packersArticles} categories={[]} showControls={false} title="Green Bay Packers News" />
    </>
  );
}

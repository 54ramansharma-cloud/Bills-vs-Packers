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
  title: 'Buffalo Bills Hub | Roster, Josh Allen Stats, Schedule & News',
  description:
    'Buffalo Bills NFL team portal featuring Josh Allen, James Cook, Dalton Kincaid, active roster stats, Bills schedule, Highmark Stadium weather, and news.',
  path: '/buffalo-bills',
});

export default async function BuffaloBillsPage() {
  const [playersData, schedule, lambeauWeather, highmarkWeather] = await Promise.all([
    getPlayersAndComparisonData(),
    getSchedulesData(),
    getStadiumWeather('lambeau'),
    getStadiumWeather('highmark'),
  ]);

  const billsArticles = ARTICLES.filter(
    (a) => a.category === 'Buffalo Bills' || a.category === 'Match Recaps' || a.category === 'Player Reports',
  );

  return (
    <>
      <PageHeader
        eyebrow="AFC East • Orchard Park, NY"
        title="Buffalo Bills"
        description="Official-API roster statistics, season schedule, key offensive leaders (Josh Allen, James Cook, Dalton Kincaid), and Bills news."
        path="/buffalo-bills"
        breadcrumbItems={[{ name: 'Home', href: '/' }, { name: 'Buffalo Bills' }]}
      />

      <section className="py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="editorial-card flex flex-col items-start gap-6 rounded-2xl p-6 sm:flex-row sm:items-center">
            <TeamLogo team="BUF" size="lg" />
            <div>
              <h2 className="font-display text-2xl font-bold uppercase text-navy-950">
                Buffalo Bills Team Profile
              </h2>
              <p className="mt-2 max-w-3xl text-sm text-slate-600">
                Competing in the AFC East at Highmark Stadium in Orchard Park, New York, Buffalo holds an
                11–4 all-time regular-season series advantage over the Green Bay Packers since 1974 and
                sits at 11–2 entering Week 15 against the Chicago Bears (Dec 19, 2026 at 8:20 PM ET).
              </p>
            </div>
          </div>
        </div>
      </section>

      <PlayerStatsClient playersData={playersData} defaultTeam="BUF" />
      <ScheduleClient schedule={schedule} defaultTab="bills" />
      <StadiumWeatherClient initialLambeau={lambeauWeather} initialHighmark={highmarkWeather} />
      <NewsGridClient articles={billsArticles} categories={[]} showControls={false} title="Buffalo Bills News" />
    </>
  );
}

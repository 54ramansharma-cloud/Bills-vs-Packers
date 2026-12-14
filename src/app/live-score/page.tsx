import type { Metadata } from 'next';
import { buildPageMetadata, sportsEventJsonLd } from '@/lib/seo';
import { getMatchupCenterData } from '@/lib/nfl-api';
import { PageHeader } from '@/components/PageHeader';
import { LiveMatchCenterClient } from '@/components/LiveMatchCenterClient';
import { BroadcastSection } from '@/components/BroadcastSection';
import { JsonLd } from '@/components/JsonLd';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = buildPageMetadata({
  title: 'Bills vs Packers Live Score | Quarter Scores & Play-by-Play',
  description:
    'Live Buffalo Bills vs Green Bay Packers scoreboard, quarter-by-quarter scoring, game clock, possession tracker, and scoring updates.',
  path: '/live-score',
});

export default async function LiveScorePage() {
  const matchCenter = await getMatchupCenterData();
  const eventSchema = sportsEventJsonLd(matchCenter.match);

  return (
    <>
      {eventSchema && <JsonLd data={eventSchema} />}
      <PageHeader
        eyebrow="Live Match Center"
        title="Bills vs Packers Live Score"
        description="Real-time scoreboard, quarter-wise scoring, game clock, and scoring updates fetched directly from our licensed NFL API."
        path="/live-score"
        breadcrumbItems={[{ name: 'Home', href: '/' }, { name: 'Live Score' }]}
      />
      <LiveMatchCenterClient initialData={matchCenter} />
      <BroadcastSection matchCenter={matchCenter} />
    </>
  );
}

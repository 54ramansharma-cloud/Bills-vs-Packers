import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';
import { getMatchupCenterData, getSchedulesData } from '@/lib/nfl-api';
import { PageHeader } from '@/components/PageHeader';
import { ScheduleClient } from '@/components/ScheduleClient';
import { BroadcastSection } from '@/components/BroadcastSection';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = buildPageMetadata({
  title: 'NFL Schedule | Bills vs Packers & Weekly NFL Matchups',
  description:
    'Dynamic NFL schedule featuring Buffalo Bills and Green Bay Packers games alongside weekly NFL matchups like Giants vs Seahawks, Chargers vs Raiders, Colts vs Eagles, Broncos vs Jets, Falcons vs Browns, Titans vs Lions, Texans vs Commanders, Buccaneers vs Ravens, and Saints vs Panthers.',
  keywords: [
    'nfl schedule',
    'bills vs packers',
    'bills',
    'giants vs seahawks',
    'chargers vs raiders',
    'colts vs eagles',
    'broncos vs jets',
    'falcons vs browns',
    'titans vs lions',
    'texans vs commanders',
    'buccaneers vs ravens',
    'saints vs panthers',
  ],
  path: '/nfl-schedule',
});

export default async function NflSchedulePage() {
  const [schedule, matchCenter] = await Promise.all([
    getSchedulesData(),
    getMatchupCenterData(),
  ]);

  return (
    <>
      <PageHeader
        eyebrow="NFL Fixtures & Broadcasts"
        title="NFL Schedule"
        description="Dynamic Buffalo Bills, Green Bay Packers, and head-to-head NFL schedules with stadium details and official TV networks."
        path="/nfl-schedule"
        breadcrumbItems={[{ name: 'Home', href: '/' }, { name: 'NFL Schedule' }]}
      />
      <ScheduleClient schedule={schedule} defaultTab="bills" />
      <BroadcastSection matchCenter={matchCenter} />
    </>
  );
}

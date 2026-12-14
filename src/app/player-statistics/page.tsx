import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';
import { getPlayersAndComparisonData } from '@/lib/nfl-api';
import { PageHeader } from '@/components/PageHeader';
import { PlayerStatsClient } from '@/components/PlayerStatsClient';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = buildPageMetadata({
  title: 'Bills vs Packers Player Statistics | Josh Allen, Jordan Love, James Cook & Dalton Kincaid',
  description:
    'Live API-backed player statistics and official active rosters for Buffalo Bills and Green Bay Packers, covering passing yards, touchdowns, rushing, receiving, tackles, sacks, and interceptions.',
  path: '/player-statistics',
});

export default async function PlayerStatisticsPage() {
  const playersData = await getPlayersAndComparisonData();

  return (
    <>
      <PageHeader
        eyebrow="Official Team Rosters"
        title="Bills & Packers Player Statistics"
        description="Passing yards, touchdowns, rushing yards, receiving yards, tackles, sacks, and interceptions for Josh Allen, Jordan Love, James Cook, Dalton Kincaid, and active rosters."
        path="/player-statistics"
        breadcrumbItems={[{ name: 'Home', href: '/' }, { name: 'Player Statistics' }]}
      />
      <PlayerStatsClient playersData={playersData} />
    </>
  );
}

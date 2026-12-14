import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';
import { getPlayersAndComparisonData } from '@/lib/nfl-api';
import { HISTORICAL_MATCHES } from '@/lib/verified-content';
import { PageHeader } from '@/components/PageHeader';
import { TeamComparisonClient } from '@/components/TeamComparisonClient';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = buildPageMetadata({
  title: 'Bills vs Packers Team Comparison | Offense, Defense & Turnovers',
  description:
    'Compare Buffalo Bills vs Green Bay Packers total points, passing yards, rushing yards, total offensive yards, defensive sacks, turnovers, and third-down conversions.',
  path: '/team-comparison',
});

export default async function TeamComparisonPage() {
  const playersData = await getPlayersAndComparisonData();

  return (
    <>
      <PageHeader
        eyebrow="Statistical Comparison"
        title="Bills vs Packers Team Comparison"
        description="Interactive visual comparison charts for total points, passing, rushing, defense, turnovers, and third-down efficiency."
        path="/team-comparison"
        breadcrumbItems={[{ name: 'Home', href: '/' }, { name: 'Team Comparison' }]}
      />
      <TeamComparisonClient playersData={playersData} historicalMatches={HISTORICAL_MATCHES} />
    </>
  );
}

import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';
import { getMatchupCenterData } from '@/lib/nfl-api';
import { getSeriesSummary, HISTORICAL_MATCHES } from '@/lib/verified-content';
import { PageHeader } from '@/components/PageHeader';
import { LiveMatchCenterClient } from '@/components/LiveMatchCenterClient';
import { HistoryListClient } from '@/components/HistoryListClient';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = buildPageMetadata({
  title: 'Bills vs Packers Match Results | Scores & All-Time History (1974–2026)',
  description:
    'Verified Buffalo Bills vs Green Bay Packers final scores, quarter-by-quarter breakdowns, and complete 15-game head-to-head series history.',
  path: '/match-results',
});

export default async function MatchResultsPage() {
  const matchCenter = await getMatchupCenterData();
  const seriesSummary = getSeriesSummary();

  return (
    <>
      <PageHeader
        eyebrow="Verified Box Scores & Archive"
        title="Bills vs Packers Match Results"
        description="Latest NFL API final results alongside every verified regular-season meeting between Buffalo and Green Bay from 1974 to 2026."
        path="/match-results"
        breadcrumbItems={[{ name: 'Home', href: '/' }, { name: 'Match Results' }]}
      />
      <LiveMatchCenterClient initialData={matchCenter} />
      <HistoryListClient matches={HISTORICAL_MATCHES} seriesSummary={seriesSummary} />
    </>
  );
}

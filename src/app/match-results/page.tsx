import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';
import { getMatchupCenterData } from '@/lib/nfl-api';
import { getSeriesSummary, HISTORICAL_MATCHES } from '@/lib/verified-content';
import { PageHeader } from '@/components/PageHeader';
import { LiveMatchCenterClient } from '@/components/LiveMatchCenterClient';
import { HistoryListClient } from '@/components/HistoryListClient';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = buildPageMetadata({
  title: 'Match Results: Bills 40, Packers 37 & All-Time History',
  description:
    'Verified Buffalo Bills vs Green Bay Packers results including Bills 40-37 at Lambeau Field (Dec 13, 2026) and the complete 15-game series archive (11-4 BUF).',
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

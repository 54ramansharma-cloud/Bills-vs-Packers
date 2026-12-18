import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';
import { ARTICLE_CATEGORIES, ARTICLES } from '@/lib/verified-content';
import { PageHeader } from '@/components/PageHeader';
import { NewsGridClient } from '@/components/NewsGridClient';

export const metadata: Metadata = buildPageMetadata({
  title: 'Trending NFL News, Mike Evans, Chargers & Bills 40-37',
  description:
    'Verified December 18, 2026 NFL news: Mike Evans injury update and 106-yard TNF stats, Los Angeles Chargers vs 49ers 21-31 recap & Week 16 schedule, Bills vs Bears, Packers vs Dolphins, and Bills 40-37.',
  path: '/nfl-news',
});

export default function NflNewsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Editorial Portal"
        title="NFL News & Analysis"
        description="Original, fact-checked articles covering Buffalo Bills vs Green Bay Packers matchups, player milestones, stadium conditions, and TV guides."
        path="/nfl-news"
        breadcrumbItems={[{ name: 'Home', href: '/' }, { name: 'NFL News' }]}
      />
      <NewsGridClient
        articles={ARTICLES}
        categories={ARTICLE_CATEGORIES}
        showControls={true}
        title="All Verified Articles"
      />
    </>
  );
}

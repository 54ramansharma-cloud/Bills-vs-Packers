import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';
import { ARTICLE_CATEGORIES, ARTICLES } from '@/lib/verified-content';
import { PageHeader } from '@/components/PageHeader';
import { NewsGridClient } from '@/components/NewsGridClient';

export const metadata: Metadata = buildPageMetadata({
  title: 'Trending NFL News, Week 15 Injury Reports & Bills 40-37',
  description:
    'Verified December 17, 2026 NFL news covering Tucker Kraft’s IR move, Thursday Night Football (49ers at Chargers), Bills vs Bears and Packers vs Dolphins Week 15 injury reports, and Bills 40-37 recap.',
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

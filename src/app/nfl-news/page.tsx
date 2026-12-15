import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';
import { ARTICLE_CATEGORIES, ARTICLES } from '@/lib/verified-content';
import { PageHeader } from '@/components/PageHeader';
import { NewsGridClient } from '@/components/NewsGridClient';

export const metadata: Metadata = buildPageMetadata({
  title: 'Trending NFL News, Bills 40-37 Recaps & Injury Reports',
  description:
    'Verified NFL news covering Bills vs Packers 40-37, Josh Allen and Jordan Love highlights, Tucker Kraft injury updates, and Week 14-15 playoff standings.',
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

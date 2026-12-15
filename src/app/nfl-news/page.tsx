import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';
import { ARTICLE_CATEGORIES, ARTICLES } from '@/lib/verified-content';
import { PageHeader } from '@/components/PageHeader';
import { NewsGridClient } from '@/components/NewsGridClient';

export const metadata: Metadata = buildPageMetadata({
  title: 'Trending NFL News, Bills 40-37, Steelers, J.K. Dobbins & Injury Reports',
  description:
    'Verified NFL news covering Bills vs Packers 40-37, Pittsburgh Steelers MNF vs Jaguars, J.K. Dobbins TD, Dante Moore NFL Draft update, Tucker Kraft injury, and Week 14-15 standings.',
  keywords: [
    'bills vs packers',
    'steelers',
    'j.k. dobbins',
    'dante moore',
    'tucker kraft',
    'josh allen stats',
    'jordan love stats',
    'nfl week 14 scores',
  ],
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

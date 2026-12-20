import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';
import { ARTICLE_CATEGORIES, ARTICLES } from '@/lib/verified-content';
import { PageHeader } from '@/components/PageHeader';
import { NewsGridClient } from '@/components/NewsGridClient';

export const metadata: Metadata = buildPageMetadata({
  title: 'Trending NFL News: Bears 14-9 Bills, Packers Gameday & Bills 40-37',
  description:
    'Verified December 20, 2026 NFL news: Chicago Bears 14, Buffalo Bills 9 Saturday box score, Seahawks 25-17 Eagles, Packers vs Dolphins gameday status (Josh Jacobs & Micah Parsons cleared, Karl Brooks to IR), and Mike Evans injury update.',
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

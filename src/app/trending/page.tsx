import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';
import { TRENDING_ARTICLES, TRENDING_CATEGORIES } from '@/lib/trending-hub';
import { PageHeader } from '@/components/PageHeader';
import { NewsGridClient } from '@/components/NewsGridClient';

export const metadata: Metadata = buildPageMetadata({
  title: 'Trending Hub: Multi-Sport, Movies & World Updates',
  description:
    'Verified December 18, 2026 trending news hub covering Hawks vs Nuggets, Real Madrid, UConn vs FAU, Rory McIlroy, Roberto Martinez, Avengers: Doomsday ending & post-credits, Netflix/Disney+ movies, and global headlines.',
  path: '/trending',
});

export default function TrendingHubPage() {
  return (
    <>
      <PageHeader
        eyebrow="Multi-Topic Editorial Hub"
        title="Trending News & Entertainment"
        description="Dedicated coverage outside our Buffalo Bills vs Green Bay Packers NFL hub—featuring verified NBA, soccer, golf, movie releases, streaming guides, and breaking world headlines."
        path="/trending"
        breadcrumbItems={[{ name: 'Home', href: '/' }, { name: 'Trending Hub' }]}
      />
      <NewsGridClient
        articles={TRENDING_ARTICLES}
        categories={TRENDING_CATEGORIES}
        showControls={true}
        title="Verified Trending Reports"
        basePath="/trending"
        eyebrow="Multi-Sport, Cinema & World"
        allHref="/nfl-news"
        allLabel="Switch to NFL News"
        searchPlaceholder="Search sports, movies, or headlines..."
        searchAriaLabel="Search trending hub articles"
      />
    </>
  );
}

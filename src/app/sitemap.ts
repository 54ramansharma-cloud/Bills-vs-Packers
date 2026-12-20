import type { MetadataRoute } from 'next';
import { ARTICLES } from '@/lib/verified-content';
import { TRENDING_ARTICLES } from '@/lib/trending-hub';
import { getSiteUrl } from '@/lib/seo';

const CONTENT_LAST_MODIFIED = new Date('2026-12-18T17:50:00Z');
const POLICY_LAST_MODIFIED = new Date('2026-12-14T12:00:00Z');

const PUBLIC_ROUTES: {
  path: string;
  lastModified: Date;
  changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'];
  priority: number;
}[] = [
  { path: '/', lastModified: CONTENT_LAST_MODIFIED, changeFrequency: 'daily', priority: 1.0 },
  { path: '/live-score', lastModified: CONTENT_LAST_MODIFIED, changeFrequency: 'daily', priority: 0.95 },
  { path: '/match-preview', lastModified: CONTENT_LAST_MODIFIED, changeFrequency: 'daily', priority: 0.9 },
  { path: '/match-results', lastModified: CONTENT_LAST_MODIFIED, changeFrequency: 'daily', priority: 0.9 },
  { path: '/player-statistics', lastModified: CONTENT_LAST_MODIFIED, changeFrequency: 'daily', priority: 0.9 },
  { path: '/team-comparison', lastModified: CONTENT_LAST_MODIFIED, changeFrequency: 'daily', priority: 0.85 },
  { path: '/buffalo-bills', lastModified: CONTENT_LAST_MODIFIED, changeFrequency: 'daily', priority: 0.85 },
  { path: '/green-bay-packers', lastModified: CONTENT_LAST_MODIFIED, changeFrequency: 'daily', priority: 0.85 },
  { path: '/nfl-schedule', lastModified: CONTENT_LAST_MODIFIED, changeFrequency: 'daily', priority: 0.85 },
  { path: '/nfl-news', lastModified: CONTENT_LAST_MODIFIED, changeFrequency: 'daily', priority: 0.9 },
  { path: '/trending', lastModified: CONTENT_LAST_MODIFIED, changeFrequency: 'daily', priority: 0.85 },
  { path: '/about-us', lastModified: POLICY_LAST_MODIFIED, changeFrequency: 'monthly', priority: 0.4 },
  { path: '/contact-us', lastModified: POLICY_LAST_MODIFIED, changeFrequency: 'monthly', priority: 0.4 },
  { path: '/privacy-policy', lastModified: POLICY_LAST_MODIFIED, changeFrequency: 'yearly', priority: 0.3 },
  { path: '/terms-and-conditions', lastModified: POLICY_LAST_MODIFIED, changeFrequency: 'yearly', priority: 0.3 },
  { path: '/disclaimer', lastModified: POLICY_LAST_MODIFIED, changeFrequency: 'yearly', priority: 0.3 },
  { path: '/cookie-policy', lastModified: POLICY_LAST_MODIFIED, changeFrequency: 'yearly', priority: 0.3 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getSiteUrl();

  const staticEntries: MetadataRoute.Sitemap = PUBLIC_ROUTES.map((route) => ({
    url: `${baseUrl}${route.path}`,
    lastModified: route.lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const articleEntries: MetadataRoute.Sitemap = ARTICLES.map((article) => ({
    url: `${baseUrl}/nfl-news/${article.slug}`,
    lastModified: new Date(article.updatedAt),
    changeFrequency: 'weekly',
    priority: 0.8,
  }));

  const trendingEntries: MetadataRoute.Sitemap = TRENDING_ARTICLES.map((article) => ({
    url: `${baseUrl}/trending/${article.slug}`,
    lastModified: new Date(article.updatedAt),
    changeFrequency: 'weekly',
    priority: 0.75,
  }));

  return [...staticEntries, ...articleEntries, ...trendingEntries];
}

import type { MetadataRoute } from 'next';
import { ARTICLES } from '@/lib/verified-content';
import { getSiteUrl } from '@/lib/seo';

const SITE_LAST_MODIFIED = new Date('2026-12-15T08:45:00Z');

const PUBLIC_ROUTES: {
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'];
  priority: number;
}[] = [
  { path: '/', changeFrequency: 'hourly', priority: 1.0 },
  { path: '/live-score', changeFrequency: 'always', priority: 0.95 },
  { path: '/match-preview', changeFrequency: 'daily', priority: 0.9 },
  { path: '/match-results', changeFrequency: 'daily', priority: 0.9 },
  { path: '/player-statistics', changeFrequency: 'daily', priority: 0.9 },
  { path: '/team-comparison', changeFrequency: 'daily', priority: 0.85 },
  { path: '/buffalo-bills', changeFrequency: 'daily', priority: 0.85 },
  { path: '/green-bay-packers', changeFrequency: 'daily', priority: 0.85 },
  { path: '/nfl-schedule', changeFrequency: 'daily', priority: 0.85 },
  { path: '/nfl-news', changeFrequency: 'daily', priority: 0.9 },
  { path: '/about-us', changeFrequency: 'monthly', priority: 0.4 },
  { path: '/contact-us', changeFrequency: 'monthly', priority: 0.4 },
  { path: '/privacy-policy', changeFrequency: 'yearly', priority: 0.3 },
  { path: '/terms-and-conditions', changeFrequency: 'yearly', priority: 0.3 },
  { path: '/disclaimer', changeFrequency: 'yearly', priority: 0.3 },
  { path: '/cookie-policy', changeFrequency: 'yearly', priority: 0.3 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getSiteUrl();

  const staticEntries: MetadataRoute.Sitemap = PUBLIC_ROUTES.map((route) => ({
    url: `${baseUrl}${route.path}`,
    lastModified: SITE_LAST_MODIFIED,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const articleEntries: MetadataRoute.Sitemap = ARTICLES.map((article) => ({
    url: `${baseUrl}/nfl-news/${article.slug}`,
    lastModified: new Date(article.updatedAt),
    changeFrequency: 'weekly',
    priority: 0.8,
  }));

  return [...staticEntries, ...articleEntries];
}

import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { TRENDING_ARTICLES } from '@/lib/trending-hub';
import { buildPageMetadata } from '@/lib/seo';
import { ArticleDetailView } from '@/components/ArticleDetailView';

export function generateStaticParams() {
  return TRENDING_ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = TRENDING_ARTICLES.find((a) => a.slug === slug);
  if (!article) {
    return buildPageMetadata({
      title: 'Article Not Found',
      description: 'Requested trending report was not found.',
      path: '/trending',
      noIndex: true,
    });
  }

  return buildPageMetadata({
    title: article.seoTitle,
    description: article.metaDescription,
    path: `/trending/${article.slug}`,
    type: 'article',
    imagePath: article.imageUrl,
    publishedTime: article.publishedAt,
    modifiedTime: article.updatedAt,
    absoluteTitle: true,
  });
}

const TRENDING_QUICK_LINKS = [
  { href: '/trending', label: 'All Trending Reports' },
  { href: '/nfl-news', label: 'Bills vs Packers NFL News' },
  { href: '/live-score', label: 'NFL Live Scoreboard' },
  { href: '/nfl-schedule', label: '2026 NFL Schedule' },
];

export default async function TrendingDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = TRENDING_ARTICLES.find((a) => a.slug === slug);
  if (!article) notFound();

  const related = TRENDING_ARTICLES.filter(
    (a) => a.slug !== article.slug && article.relatedSlugs.includes(a.slug),
  ).slice(0, 3);

  return (
    <ArticleDetailView
      article={article}
      related={related}
      sectionName="Trending Hub"
      sectionHref="/trending"
      quickLinks={TRENDING_QUICK_LINKS}
    />
  );
}

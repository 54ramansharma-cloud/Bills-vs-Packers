import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ARTICLES } from '@/lib/verified-content';
import { buildPageMetadata } from '@/lib/seo';
import { ArticleDetailView } from '@/components/ArticleDetailView';

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = ARTICLES.find((a) => a.slug === slug);
  if (!article) {
    return buildPageMetadata({
      title: 'Article Not Found',
      description: 'Requested NFL article was not found.',
      path: '/nfl-news',
      noIndex: true,
    });
  }

  return buildPageMetadata({
    title: article.seoTitle,
    description: article.metaDescription,
    path: `/nfl-news/${article.slug}`,
    type: 'article',
    imagePath: article.imageUrl,
    publishedTime: article.publishedAt,
    modifiedTime: article.updatedAt,
    absoluteTitle: true,
  });
}

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = ARTICLES.find((a) => a.slug === slug);
  if (!article) notFound();

  const related = ARTICLES.filter(
    (a) => a.slug !== article.slug && article.relatedSlugs.includes(a.slug),
  ).slice(0, 3);

  return (
    <ArticleDetailView
      article={article}
      related={related}
      sectionName="NFL News"
      sectionHref="/nfl-news"
    />
  );
}

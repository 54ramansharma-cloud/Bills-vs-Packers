import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Calendar, ExternalLink, ShieldCheck, User } from 'lucide-react';
import { ARTICLES } from '@/lib/verified-content';
import { articleJsonLd, breadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { JsonLd } from '@/components/JsonLd';
import { AdSlot } from '@/components/AdSlot';
import { NativeAdBlock } from '@/components/NativeAdBlock';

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

function renderInline(text: string): React.ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\]\([^)]+\))/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={idx} className="font-bold text-navy-950">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('*') && part.endsWith('*')) {
      return (
        <em key={idx} className="italic text-slate-600">
          {part.slice(1, -1)}
        </em>
      );
    }
    const m = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (m) {
      const [, label, href] = m;
      if (href.startsWith('/')) {
        return (
          <Link key={idx} href={href} className="font-semibold text-navy-700 underline hover:text-crimson-600">
            {label}
          </Link>
        );
      }
      return (
        <a
          key={idx}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-navy-700 underline hover:text-crimson-600"
        >
          {label}
        </a>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

function renderArticleMarkdown(markdown: string) {
  const lines = markdown.split('\n');
  const blocks: React.ReactNode[] = [];
  let listItems: string[] = [];

  const flushList = (key: string) => {
    if (!listItems.length) return;
    blocks.push(
      <ul key={`${key}-ul`} className="my-4 list-disc space-y-2 pl-6 text-slate-700">
        {listItems.map((item, i) => (
          <li key={i} className="leading-relaxed">
            {renderInline(item)}
          </li>
        ))}
      </ul>,
    );
    listItems = [];
  };

  lines.forEach((raw, idx) => {
    const line = raw.trim();
    if (!line) {
      flushList(`empty-${idx}`);
      return;
    }
    if (line.startsWith('## ')) {
      flushList(`h2-${idx}`);
      blocks.push(
        <h2
          key={`h2-${idx}`}
          className="mb-3 mt-8 font-display text-2xl font-extrabold uppercase tracking-wide text-navy-950 sm:text-3xl"
        >
          {line.slice(3)}
        </h2>,
      );
      return;
    }
    if (line.startsWith('- ')) {
      listItems.push(line.slice(2));
      return;
    }
    flushList(`p-${idx}`);
    blocks.push(
      <p key={`p-${idx}`} className="my-4 leading-relaxed text-slate-700">
        {renderInline(line)}
      </p>,
    );
  });

  flushList('end');
  return blocks;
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

  const renderedBlocks = renderArticleMarkdown(article.contentMarkdown);
  const splitPoint = Math.max(1, Math.floor(renderedBlocks.length / 2));

  return (
    <>
      <JsonLd data={articleJsonLd(article)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'NFL News', path: '/nfl-news' },
          { name: article.title, path: `/nfl-news/${article.slug}` },
        ])}
      />

      <div className="editorial-band border-b border-sky-200 py-5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: 'Home', href: '/' },
              { name: 'NFL News', href: '/nfl-news' },
              { name: article.category },
            ]}
          />
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-3">
          <article className="editorial-card rounded-2xl p-5 sm:p-8 lg:col-span-2">
            <Link
              href="/nfl-news"
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-navy-700 hover:text-crimson-600"
            >
              <ArrowLeft className="h-4 w-4" /> Back to NFL News
            </Link>

            <div className="mt-4 flex flex-wrap items-center gap-3 text-xs font-bold uppercase tracking-wider">
              <span className="rounded-md bg-crimson-600 px-3 py-1 text-white">
                {article.category}
              </span>
              <span className="inline-flex items-center gap-1 text-skylight-600">
                <ShieldCheck className="h-4 w-4" /> Fact-Checked Article
              </span>
            </div>

            <h1 className="mt-4 font-display text-3xl font-extrabold leading-tight text-navy-950 sm:text-4xl lg:text-5xl">
              {article.title}
            </h1>

            <div className="mt-4 flex flex-wrap items-center gap-4 border-b border-sky-100 pb-5 text-xs text-slate-500">
              <span className="inline-flex items-center gap-1.5">
                <User className="h-3.5 w-3.5 text-crimson-600" />
                {article.authorName}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-navy-700" />
                Published {new Date(article.publishedAt).toLocaleDateString()}
              </span>
              <span>Source: {article.sourceName}</span>
              <a
                href={article.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-navy-700 hover:text-crimson-600"
              >
                Reference <ExternalLink className="h-3 w-3" />
              </a>
            </div>

            <figure className="mt-6 overflow-hidden rounded-2xl border border-sky-200 bg-skylight-50">
              <div className="relative aspect-[1200/630] w-full">
                <Image
                  src={article.imageUrl}
                  alt={article.imageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 800px"
                  className="object-cover"
                />
              </div>
              <figcaption className="border-t border-sky-200 px-4 py-2 text-[11px] text-slate-500">
                {article.imageCredit}
              </figcaption>
            </figure>

            <div className="mt-6 text-base">
              {renderedBlocks.slice(0, splitPoint)}
              <AdSlot placement="in-article" className="my-6" />
              {renderedBlocks.slice(splitPoint)}
            </div>
          </article>

          <aside className="space-y-6">
            <AdSlot placement="sidebar" />

            <div className="editorial-card rounded-2xl p-5">
              <h2 className="font-display text-xl font-bold uppercase text-navy-950">
                Quick Matchup Links
              </h2>
              <ul className="mt-3 space-y-2.5 text-sm font-medium text-navy-700">
                <li>
                  <Link href="/live-score" className="hover:text-crimson-600">
                    Live Match Scoreboard &rarr;
                  </Link>
                </li>
                <li>
                  <Link href="/player-statistics" className="hover:text-crimson-600">
                    Josh Allen &amp; Jordan Love Stats &rarr;
                  </Link>
                </li>
                <li>
                  <Link href="/match-results" className="hover:text-crimson-600">
                    All-Time Bills vs Packers Results &rarr;
                  </Link>
                </li>
                <li>
                  <Link href="/nfl-schedule" className="hover:text-crimson-600">
                    2026 NFL Schedule &rarr;
                  </Link>
                </li>
              </ul>
            </div>
          </aside>
        </div>

        <NativeAdBlock />

        {related.length > 0 && (
          <section className="mt-14 border-t border-sky-200 pt-10">
            <h2 className="font-display text-2xl font-bold uppercase tracking-wide text-navy-950">
              Related Articles
            </h2>
            <div className="mt-5 grid gap-5 md:grid-cols-3">
              {related.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/nfl-news/${rel.slug}`}
                  className="editorial-card rounded-xl p-5 transition-colors hover:border-skylight-400"
                >
                  <div className="text-[11px] font-bold uppercase tracking-wider text-crimson-600">
                    {rel.category}
                  </div>
                  <h3 className="mt-1.5 font-display text-lg font-bold text-navy-950">
                    {rel.title}
                  </h3>
                  <p className="mt-2 text-xs text-slate-600">{rel.excerpt}</p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  );
}

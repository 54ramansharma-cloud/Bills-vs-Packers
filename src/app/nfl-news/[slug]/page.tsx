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
  });
}

function renderInline(text: string): React.ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\]\([^)]+\))/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={idx} className="font-semibold text-white">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('*') && part.endsWith('*')) {
      return (
        <em key={idx} className="italic text-slate-300">
          {part.slice(1, -1)}
        </em>
      );
    }
    const m = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (m) {
      const [, label, href] = m;
      if (href.startsWith('/')) {
        return (
          <Link key={idx} href={href} className="font-semibold text-sky-400 underline hover:text-sky-300">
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
          className="font-semibold text-sky-400 underline hover:text-sky-300"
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
      <ul key={`${key}-ul`} className="my-4 list-disc space-y-2 pl-6 text-slate-300">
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
          className="mb-3 mt-8 font-display text-2xl font-bold uppercase tracking-wide text-white sm:text-3xl"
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
      <p key={`p-${idx}`} className="my-4 leading-relaxed text-slate-300">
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

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { name: 'Home', href: '/' },
            { name: 'NFL News', href: '/nfl-news' },
            { name: article.category },
          ]}
        />

        <div className="mt-4 grid gap-8 lg:grid-cols-3">
          <article className="lg:col-span-2">
            <Link
              href="/nfl-news"
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-400 hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" /> Back to NFL News
            </Link>

            <div className="mt-4 flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-wider">
              <span className="rounded-md border border-turf-500/40 bg-turf-950 px-3 py-1 text-emerald-200">
                {article.category}
              </span>
              <span className="inline-flex items-center gap-1 text-turf-400">
                <ShieldCheck className="h-4 w-4" /> Fact-Checked Article
              </span>
            </div>

            <h1 className="mt-4 font-display text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-5xl">
              {article.title}
            </h1>

            <div className="mt-4 flex flex-wrap items-center gap-4 border-b border-slate-800 pb-5 text-xs text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <User className="h-3.5 w-3.5 text-turf-400" />
                {article.authorName}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-turf-400" />
                Published {new Date(article.publishedAt).toLocaleDateString()}
              </span>
              <span>Source: {article.sourceName}</span>
              <a
                href={article.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-emerald-300 hover:text-emerald-200"
              >
                Reference <ExternalLink className="h-3 w-3" />
              </a>
            </div>

            <figure className="mt-6 overflow-hidden rounded-2xl border border-slate-800 bg-navy-950">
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
              <figcaption className="border-t border-slate-800 px-4 py-2 text-[11px] text-slate-400">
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
              <h2 className="font-display text-xl font-bold uppercase text-white">
                Quick Matchup Links
              </h2>
              <ul className="mt-3 space-y-2 text-sm text-slate-300">
                <li>
                  <Link href="/live-score" className="hover:text-white">
                    Live Match Scoreboard &rarr;
                  </Link>
                </li>
                <li>
                  <Link href="/player-statistics" className="hover:text-white">
                    Josh Allen &amp; Jordan Love Stats &rarr;
                  </Link>
                </li>
                <li>
                  <Link href="/match-results" className="hover:text-white">
                    All-Time Bills vs Packers Results &rarr;
                  </Link>
                </li>
                <li>
                  <Link href="/nfl-schedule" className="hover:text-white">
                    2026 NFL Schedule &rarr;
                  </Link>
                </li>
              </ul>
            </div>
          </aside>
        </div>

        {related.length > 0 && (
          <section className="mt-14 border-t border-slate-800 pt-10">
            <h2 className="font-display text-2xl font-bold uppercase tracking-wide text-white">
              Related Articles
            </h2>
            <div className="mt-5 grid gap-5 md:grid-cols-3">
              {related.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/nfl-news/${rel.slug}`}
                  className="editorial-card rounded-xl p-5 transition-colors hover:border-slate-600"
                >
                  <div className="text-[11px] font-bold uppercase tracking-wider text-turf-400">
                    {rel.category}
                  </div>
                  <h3 className="mt-1.5 font-display text-lg font-bold text-white">{rel.title}</h3>
                  <p className="mt-2 text-xs text-slate-400">{rel.excerpt}</p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  );
}

'use client';

import React, { useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Newspaper, Search, ShieldCheck } from 'lucide-react';
import type { Article } from '@/types/nfl';

const PAGE_SIZE = 6;

export function NewsGridClient({
  articles,
  categories,
  showControls = true,
  title = 'Recent NFL News & Analysis',
  basePath = '/nfl-news',
  eyebrow = 'Original Sports Reporting',
  allHref = '/nfl-news',
  allLabel = 'All NFL News',
  searchPlaceholder = 'Search Bills vs Packers articles...',
  searchAriaLabel = 'Search NFL news',
}: {
  articles: Article[];
  categories: string[];
  showControls?: boolean;
  title?: string;
  basePath?: string;
  eyebrow?: string;
  allHref?: string;
  allLabel?: string;
  searchPlaceholder?: string;
  searchAriaLabel?: string;
}) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return articles.filter((a) => {
      if (selectedCategory !== 'All' && a.category !== selectedCategory) return false;
      if (
        q &&
        !a.title.toLowerCase().includes(q) &&
        !a.excerpt.toLowerCase().includes(q) &&
        !a.category.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [articles, selectedCategory, query]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paginated = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  return (
    <section className="border-t border-sky-200/80 py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-crimson-600">
              <Newspaper className="h-4 w-4" />
              {eyebrow}
            </div>
            <h2 className="mt-1 font-display text-2xl font-extrabold uppercase text-navy-950 sm:text-3xl">
              {title}
            </h2>
          </div>

          <Link
            href={allHref}
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-navy-700 hover:text-crimson-600"
          >
            {allLabel} <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {showControls && (
          <div className="mb-6 space-y-4">
            <div className="relative max-w-md">
              <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
              <input
                type="search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setPage(1);
                }}
                placeholder={searchPlaceholder}
                aria-label={searchAriaLabel}
                className="w-full rounded-xl border border-sky-200 bg-white py-2.5 pl-9 pr-4 text-sm text-navy-950 placeholder-slate-400 shadow-sm focus:border-navy-700 focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(cat);
                    setPage(1);
                  }}
                  className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    selectedCategory === cat
                      ? 'border-crimson-600 bg-crimson-600 text-white'
                      : 'border-sky-200 bg-white text-slate-700 hover:border-navy-700 hover:text-navy-950'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {paginated.map((article) => (
            <article
              key={article.slug}
              className="editorial-card group flex flex-col overflow-hidden rounded-2xl transition-colors hover:border-skylight-400"
            >
              <Link
                href={`${basePath}/${article.slug}`}
                className="relative block h-44 w-full overflow-hidden bg-navy-950"
              >
                <Image
                  src={article.imageUrl}
                  alt={article.imageAlt}
                  fill
                  loading="lazy"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </Link>
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center justify-between gap-2 text-[11px] font-bold uppercase tracking-wider">
                  <span className="text-crimson-600">{article.category}</span>
                  <span className="inline-flex items-center gap-1 text-skylight-600">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    Verified
                  </span>
                </div>
                <h3 className="mt-2 font-display text-xl font-bold leading-snug text-navy-950 group-hover:text-navy-700">
                  <Link href={`${basePath}/${article.slug}`}>{article.title}</Link>
                </h3>
                <p className="mt-2 flex-1 text-xs leading-relaxed text-slate-600 sm:text-sm">
                  {article.excerpt}
                </p>
                <div className="mt-4 flex items-center justify-between border-t border-sky-100 pt-3 text-xs text-slate-500">
                  <span>{new Date(article.publishedAt).toLocaleDateString()}</span>
                  <Link
                    href={`${basePath}/${article.slug}`}
                    className="inline-flex items-center gap-1 font-bold text-navy-700 hover:text-crimson-600"
                  >
                    Read Article <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        {totalPages > 1 && (
          <nav aria-label="Article pagination" className="mt-8 flex items-center justify-center gap-2">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((pNum) => (
              <button
                key={pNum}
                type="button"
                onClick={() => setPage(pNum)}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-bold ${
                  pNum === safePage
                    ? 'bg-crimson-600 text-white'
                    : 'border border-sky-200 bg-white text-navy-900 hover:border-navy-700'
                }`}
              >
                {pNum}
              </button>
            ))}
          </nav>
        )}
      </div>
    </section>
  );
}

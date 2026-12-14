import type { Metadata } from 'next';
import Link from 'next/link';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: '404 Page Not Found',
  description: 'The requested page on Bills vs Packers Portal could not be found.',
  path: '/404',
  noIndex: true,
});

export default function NotFound() {
  return (
    <section className="editorial-band py-20">
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
        <div className="inline-block rounded-md border border-turf-500/40 bg-turf-950 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-emerald-200">
          Error 404
        </div>
        <h1 className="mt-4 font-display text-4xl font-extrabold uppercase tracking-tight text-white sm:text-5xl">
          Page Not Found
        </h1>
        <p className="mt-3 text-sm text-slate-300 sm:text-base">
          The Bills vs Packers page or article you requested does not exist or may have moved.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="rounded-lg bg-turf-700 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-turf-500 hover:text-navy-950"
          >
            Back to Homepage
          </Link>
          <Link
            href="/live-score"
            className="rounded-lg border border-slate-700 bg-navy-900 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:border-slate-500"
          >
            Live Score
          </Link>
          <Link
            href="/nfl-news"
            className="rounded-lg border border-slate-700 bg-navy-900 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:border-slate-500"
          >
            NFL News
          </Link>
        </div>
      </div>
    </section>
  );
}

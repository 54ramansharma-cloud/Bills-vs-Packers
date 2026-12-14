import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';
import { PageHeader } from '@/components/PageHeader';

export const metadata: Metadata = buildPageMetadata({
  title: 'About Us | Bills vs Packers Independent NFL Portal',
  description:
    'Learn about Bills vs Packers Portal, our database-free architecture, verified NFL API standards, and independent sports journalism.',
  path: '/about-us',
});

export default function AboutUsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Editorial Standards"
        title="About Us"
        description="Independent NFL coverage built for Buffalo Bills and Green Bay Packers fans."
        path="/about-us"
        breadcrumbItems={[{ name: 'Home', href: '/' }, { name: 'About Us' }]}
      />
      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="editorial-card space-y-5 rounded-2xl p-6 text-sm leading-relaxed text-slate-700 sm:p-8">
            <p>
              <strong>Bills vs Packers Portal</strong> is an independent sports publication dedicated
              to Buffalo Bills vs Green Bay Packers matchups, live scores, verified NFL player
              statistics, team comparisons, Lambeau Field weather, and schedule guides.
            </p>
            <h2 className="font-display text-2xl font-bold uppercase text-navy-950">
              Database-Free Real-Time Architecture
            </h2>
            <p>
              Unlike legacy sports aggregators, this website operates completely without a persistent
              user database. Live scores, schedules, and player metrics are fetched directly on
              demand from licensed NFL API routes using secure server-side environment variables and
              short-lived temporary caching.
            </p>
            <h2 className="font-display text-2xl font-bold uppercase text-navy-950">
              Verification Commitment
            </h2>
            <p>
              We never publish fabricated scores, invented player statistics, or unverified rumors.
              When upstream API feeds are unavailable, we clearly inform visitors.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

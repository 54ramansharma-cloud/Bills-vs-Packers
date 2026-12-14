import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';
import { PageHeader } from '@/components/PageHeader';

export const metadata: Metadata = buildPageMetadata({
  title: 'Privacy Policy | Bills vs Packers Portal',
  description:
    'Privacy Policy explaining our zero-database design, API security, and minimal visitor data practices.',
  path: '/privacy-policy',
});

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Privacy & Security"
        title="Privacy Policy"
        description="Effective Date: December 2026"
        path="/privacy-policy"
        breadcrumbItems={[{ name: 'Home', href: '/' }, { name: 'Privacy Policy' }]}
      />
      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="editorial-card space-y-5 rounded-2xl p-6 text-sm leading-relaxed text-slate-700 sm:p-8">
            <p>
              Bills vs Packers Portal is engineered with a database-free architecture. We do not run
              persistent user databases, user accounts, or behavioral profiling stores.
            </p>
            <h2 className="font-display text-2xl font-bold uppercase text-navy-950">
              Server-Side API Security
            </h2>
            <p>
              All licensed NFL and meteorological API requests execute exclusively inside Next.js
              Server API Routes. API credentials are stored in encrypted server environment variables
              and are never transmitted to browsers.
            </p>
            <h2 className="font-display text-2xl font-bold uppercase text-navy-950">
              Analytics &amp; Advertising
            </h2>
            <p>
              When Google Analytics 4 or Google AdSense is enabled by the site administrator via
              environment variables, standard aggregate measurement cookies may apply as detailed in
              our Cookie Policy.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

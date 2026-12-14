import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';
import { PageHeader } from '@/components/PageHeader';

export const metadata: Metadata = buildPageMetadata({
  title: 'Terms and Conditions | Bills vs Packers Portal',
  description: 'Terms and conditions governing use of Bills vs Packers Portal.',
  path: '/terms-and-conditions',
});

export default function TermsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Legal Terms"
        title="Terms and Conditions"
        description="Rules and informational terms for accessing Bills vs Packers Portal."
        path="/terms-and-conditions"
        breadcrumbItems={[{ name: 'Home', href: '/' }, { name: 'Terms and Conditions' }]}
      />
      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="editorial-card space-y-5 rounded-2xl p-6 text-sm leading-relaxed text-slate-700 sm:p-8">
            <p>
              All match scores, schedules, stadium weather, and editorial articles on this website
              are provided for informational and journalistic reference.
            </p>
            <h2 className="font-display text-2xl font-bold uppercase text-navy-950">
              API Availability &amp; Accuracy
            </h2>
            <p>
              Live data relies on external licensed sports and weather providers. Temporary caching
              and rate-limit protections are enforced to preserve stability; however, uninterrupted
              real-time uptime cannot be guaranteed during upstream provider outages.
            </p>
            <h2 className="font-display text-2xl font-bold uppercase text-navy-950">
              Permitted Use
            </h2>
            <p>
              Automated scraping of private API endpoints or bypassing rate limits is prohibited.
              Public editorial content may be referenced with attribution.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

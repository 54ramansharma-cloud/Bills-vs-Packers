import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';
import { PageHeader } from '@/components/PageHeader';

export const metadata: Metadata = buildPageMetadata({
  title: 'Cookie Policy | Bills vs Packers Portal',
  description:
    'Cookie Policy for Bills vs Packers Portal covering essential functionality, optional Google Analytics 4, and ad slot configurations.',
  path: '/cookie-policy',
});

export default function CookiePolicyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Transparency"
        title="Cookie Policy"
        description="How cookies and browser storage are handled on this database-free site."
        path="/cookie-policy"
        breadcrumbItems={[{ name: 'Home', href: '/' }, { name: 'Cookie Policy' }]}
      />
      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="editorial-card space-y-5 rounded-2xl p-6 text-sm leading-relaxed text-slate-700 sm:p-8">
            <p>
              Bills vs Packers Portal does not set authentication, session, or database-tracking
              cookies of its own.
            </p>
            <h2 className="font-display text-2xl font-bold uppercase text-navy-950">
              Optional Third-Party Services
            </h2>
            <p>
              If Google Analytics 4 (<code>NEXT_PUBLIC_GA_MEASUREMENT_ID</code>) or Google AdSense (
              <code>NEXT_PUBLIC_ADSENSE_CLIENT_ID</code>) is configured by the site owner, those
              services may set measurement or ad-delivery cookies in accordance with Google&apos;s
              privacy policies. You can manage or block cookies in your browser settings at any time.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

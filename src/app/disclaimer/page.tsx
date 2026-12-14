import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';
import { PageHeader } from '@/components/PageHeader';

export const metadata: Metadata = buildPageMetadata({
  title: 'Disclaimer | Independent NFL Information Notice',
  description:
    'Disclaimer confirming Bills vs Packers Portal is independently operated and unaffiliated with the NFL, Buffalo Bills, or Green Bay Packers.',
  path: '/disclaimer',
});

export default function DisclaimerPage() {
  return (
    <>
      <PageHeader
        eyebrow="Independence Notice"
        title="Disclaimer"
        description="Clarification of editorial independence and trademark ownership."
        path="/disclaimer"
        breadcrumbItems={[{ name: 'Home', href: '/' }, { name: 'Disclaimer' }]}
      />
      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="editorial-card space-y-5 rounded-2xl p-6 text-sm leading-relaxed text-slate-700 sm:p-8">
            <div className="rounded-xl border border-crimson-500/30 bg-crimson-50 p-4 text-navy-950">
              <strong>Independent Publication Notice:</strong> Bills vs Packers Portal is
              independently operated and is not affiliated with, sponsored by, endorsed by, or
              officially connected to the National Football League (NFL), the Buffalo Bills, or the
              Green Bay Packers.
            </div>
            <p>
              All team names, venue names (including Lambeau Field and Highmark Stadium), and
              broadcast partner names are used strictly for factual news reporting and reference. All
              trademarks remain the property of their respective owners.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

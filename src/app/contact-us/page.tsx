import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';
import { PageHeader } from '@/components/PageHeader';
import { ContactFormClient } from '@/components/ContactFormClient';

export const metadata: Metadata = buildPageMetadata({
  title: 'Contact Us | Bills vs Packers Portal',
  description: 'Contact the Bills vs Packers independent editorial and technical team.',
  path: '/contact-us',
});

export default function ContactUsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Editorial Desk"
        title="Contact Us"
        description="Send feedback, factual corrections, or partnership inquiries without persistent data tracking."
        path="/contact-us"
        breadcrumbItems={[{ name: 'Home', href: '/' }, { name: 'Contact Us' }]}
      />
      <section className="py-10">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="editorial-card rounded-2xl p-6 sm:p-8">
            <ContactFormClient />
          </div>
        </div>
      </section>
    </>
  );
}

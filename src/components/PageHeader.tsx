import React from 'react';
import { Breadcrumbs } from './Breadcrumbs';
import { JsonLd } from './JsonLd';
import { breadcrumbJsonLd, webPageJsonLd } from '@/lib/seo';

export function PageHeader({
  eyebrow,
  title,
  description,
  path,
  breadcrumbItems,
}: {
  eyebrow: string;
  title: string;
  description: string;
  path: string;
  breadcrumbItems: { name: string; href?: string }[];
}) {
  const ldItems = breadcrumbItems.map((b) => ({ name: b.name, path: b.href || path }));

  return (
    <div className="editorial-band border-b border-sky-200 py-8 sm:py-10">
      <JsonLd data={webPageJsonLd(title, description, path)} />
      <JsonLd data={breadcrumbJsonLd(ldItems)} />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={breadcrumbItems} />
        <div className="inline-block rounded bg-crimson-600 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-widest text-white">
          {eyebrow}
        </div>
        <h1 className="mt-2 font-display text-3xl font-extrabold uppercase tracking-tight text-white sm:text-4xl">
          {title}
        </h1>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-sky-100 sm:text-base">
          {description}
        </p>
      </div>
    </div>
  );
}

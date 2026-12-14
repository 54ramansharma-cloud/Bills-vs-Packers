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
    <div className="editorial-band border-b border-slate-800/80 py-8 sm:py-10">
      <JsonLd data={webPageJsonLd(title, description, path)} />
      <JsonLd data={breadcrumbJsonLd(ldItems)} />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={breadcrumbItems} />
        <div className="text-xs font-bold uppercase tracking-widest text-turf-400">{eyebrow}</div>
        <h1 className="mt-1 font-display text-3xl font-extrabold uppercase tracking-tight text-white sm:text-4xl">
          {title}
        </h1>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">
          {description}
        </p>
      </div>
    </div>
  );
}

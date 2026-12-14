import React from 'react';
import Link from 'next/link';

export function Breadcrumbs({ items }: { items: { name: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-3 flex flex-wrap items-center gap-1.5 text-xs text-sky-200">
      {items.map((item, idx) => (
        <React.Fragment key={item.name}>
          {idx > 0 && <span aria-hidden="true">/</span>}
          {item.href ? (
            <Link href={item.href} className="hover:text-white underline-offset-2 hover:underline">
              {item.name}
            </Link>
          ) : (
            <span className="font-semibold text-white">{item.name}</span>
          )}
        </React.Fragment>
      ))}
    </nav>
  );
}

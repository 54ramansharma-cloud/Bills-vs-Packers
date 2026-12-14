import React from 'react';
import Link from 'next/link';

export function Breadcrumbs({ items }: { items: { name: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-3 flex flex-wrap items-center gap-1.5 text-xs text-slate-400">
      {items.map((item, idx) => (
        <React.Fragment key={item.name}>
          {idx > 0 && <span aria-hidden="true">/</span>}
          {item.href ? (
            <Link href={item.href} className="hover:text-white">
              {item.name}
            </Link>
          ) : (
            <span className="text-slate-200">{item.name}</span>
          )}
        </React.Fragment>
      ))}
    </nav>
  );
}

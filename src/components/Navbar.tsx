'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, Radio, X } from 'lucide-react';

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/live-score', label: 'Live Score' },
  { href: '/match-preview', label: 'Preview' },
  { href: '/match-results', label: 'Results' },
  { href: '/player-statistics', label: 'Players' },
  { href: '/team-comparison', label: 'Comparison' },
  { href: '/buffalo-bills', label: 'Bills' },
  { href: '/green-bay-packers', label: 'Packers' },
  { href: '/nfl-schedule', label: 'Schedule' },
  { href: '/nfl-news', label: 'NFL News' },
  { href: '/trending', label: 'Trending' },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-50 border-b-2 border-crimson-600 bg-navy-950 text-white shadow-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="flex shrink-0 items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-skylight-400"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-navy-700 via-skylight-500 to-crimson-600 font-display text-sm font-extrabold tracking-wider text-white ring-1 ring-skylight-200/70">
            B·P
          </span>
          <div className="leading-tight">
            <span className="block font-display text-lg font-extrabold uppercase tracking-wider text-white sm:text-xl">
              Bills <span className="text-skylight-400">vs</span> Packers
            </span>
            <span className="hidden text-[10px] font-semibold uppercase tracking-[0.18em] text-skylight-200 sm:block">
              NFL Match &amp; News Portal
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 xl:flex" aria-label="Primary navigation">
          {NAV_LINKS.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-md px-2.5 py-1.5 text-xs font-semibold uppercase tracking-wide transition-colors ${
                  active
                    ? 'bg-crimson-600 text-white shadow-sm'
                    : 'text-sky-100 hover:bg-navy-800 hover:text-white'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/live-score"
            className="hidden items-center gap-1.5 rounded-lg border border-skylight-400/50 bg-navy-800 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-sky-100 transition-colors hover:bg-crimson-600 hover:border-crimson-500 sm:inline-flex"
          >
            <Radio className="h-3.5 w-3.5 text-crimson-500" />
            Live Center
          </Link>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={open}
            className="inline-flex items-center justify-center rounded-lg border border-navy-700 bg-navy-900 p-2 text-sky-100 transition-colors hover:bg-navy-800 xl:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          className="border-t border-navy-800 bg-navy-900 px-4 py-3 xl:hidden"
          aria-label="Mobile navigation"
        >
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-5">
            {NAV_LINKS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`rounded-lg px-3 py-2.5 text-center text-xs font-semibold uppercase tracking-wide transition-colors ${
                    active
                      ? 'bg-crimson-600 text-white'
                      : 'bg-navy-950/70 text-sky-100 hover:bg-navy-800 hover:text-white'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}

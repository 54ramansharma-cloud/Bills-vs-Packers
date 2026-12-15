import React from 'react';
import { ExternalLink } from 'lucide-react';
import { BannerAdUnit } from './BannerAdUnit';

type AdPlacement = 'header' | 'in-article' | 'sidebar' | 'footer';

interface AdSlotProps {
  placement: AdPlacement;
  className?: string;
}

const SMARTLINK_URL = 'https://arwf.org/4/bf6bd6fe605cdc0126c9bfc9daf6a3e9';

export function AdSlot({ placement, className = '' }: AdSlotProps) {
  return (
    <aside
      aria-label={`Advertisement — ${placement}`}
      className={`mx-auto w-full max-w-7xl ${className}`}
    >
      <div className="flex flex-col items-center justify-center gap-2 rounded-xl border border-sky-200 bg-skylight-50/90 px-3 py-2.5 text-center">
        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-skylight-600">
          Advertisement
        </span>

        {placement === 'header' && (
          <>
            <div className="hidden md:flex justify-center">
              <BannerAdUnit
                title="Header Leaderboard Advertisement"
                adKey="fefeb2f6cd3485ef5c963c480d0beada"
                width={728}
                height={90}
                src="https://bicea.org/22/fefeb2f6cd3485ef5c963c480d0beada"
              />
            </div>
            <div className="flex md:hidden justify-center">
              <BannerAdUnit
                title="Mobile Header Advertisement"
                adKey="3e27fd8c5362b8df1a45b6d1c17024d0"
                width={320}
                height={50}
                src="https://bicea.org/22/3e27fd8c5362b8df1a45b6d1c17024d0"
              />
            </div>
          </>
        )}

        {placement === 'in-article' && (
          <>
            <div className="hidden sm:flex justify-center">
              <BannerAdUnit
                lazy
                title="In-Article Banner Advertisement"
                adKey="656a677349ae36d9ccb475a38b00511e"
                width={468}
                height={60}
                src="https://bicea.org/22/656a677349ae36d9ccb475a38b00511e"
              />
            </div>
            <div className="flex sm:hidden justify-center">
              <BannerAdUnit
                lazy
                title="In-Article Mobile Advertisement"
                adKey="cc0e60fa4970d8d938e877f7f2af91e2"
                width={300}
                height={250}
                src="https://bicea.org/22/cc0e60fa4970d8d938e877f7f2af91e2"
              />
            </div>
          </>
        )}

        {placement === 'sidebar' && (
          <div className="flex flex-col items-center gap-4">
            <BannerAdUnit
              lazy
              title="Sidebar Rectangle Advertisement"
              adKey="cc0e60fa4970d8d938e877f7f2af91e2"
              width={300}
              height={250}
              src="https://bicea.org/22/cc0e60fa4970d8d938e877f7f2af91e2"
            />
            <div className="hidden lg:flex items-start justify-center gap-3">
              <BannerAdUnit
                lazy
                title="Sidebar Tall Skyscraper Advertisement"
                adKey="4efbe894bf237ccde49fef31c631d6aa"
                width={160}
                height={600}
                src="https://bicea.org/22/4efbe894bf237ccde49fef31c631d6aa"
              />
              <BannerAdUnit
                lazy
                title="Sidebar Compact Skyscraper Advertisement"
                adKey="7de82f33cffc5c5148502ff3eab43dba"
                width={160}
                height={300}
                src="https://bicea.org/22/7de82f33cffc5c5148502ff3eab43dba"
              />
            </div>
          </div>
        )}

        {placement === 'footer' && (
          <>
            <div className="hidden md:flex justify-center">
              <BannerAdUnit
                lazy
                title="Footer Leaderboard Advertisement"
                adKey="fefeb2f6cd3485ef5c963c480d0beada"
                width={728}
                height={90}
                src="https://bicea.org/22/fefeb2f6cd3485ef5c963c480d0beada"
              />
            </div>
            <div className="hidden sm:flex md:hidden justify-center">
              <BannerAdUnit
                lazy
                title="Footer Tablet Advertisement"
                adKey="656a677349ae36d9ccb475a38b00511e"
                width={468}
                height={60}
                src="https://bicea.org/22/656a677349ae36d9ccb475a38b00511e"
              />
            </div>
            <div className="flex sm:hidden justify-center">
              <BannerAdUnit
                lazy
                title="Footer Mobile Advertisement"
                adKey="3e27fd8c5362b8df1a45b6d1c17024d0"
                width={320}
                height={50}
                src="https://bicea.org/22/3e27fd8c5362b8df1a45b6d1c17024d0"
              />
            </div>
            <a
              href={SMARTLINK_URL}
              target="_blank"
              rel="sponsored noopener noreferrer"
              className="mt-1 inline-flex items-center gap-1.5 rounded-full border border-sky-200 bg-white px-3.5 py-1 text-[11px] font-semibold text-navy-700 transition-colors hover:border-crimson-500 hover:text-crimson-600"
            >
              Sponsored Partner Offer <ExternalLink className="h-3 w-3" />
            </a>
          </>
        )}
      </div>
    </aside>
  );
}

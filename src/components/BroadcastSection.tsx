'use client';

import React, { useState } from 'react';
import { Globe2, Tv } from 'lucide-react';
import { BROADCAST_PARTNERS } from '@/lib/verified-content';
import type { MatchCenterResponse } from '@/types/nfl';

export function BroadcastSection({ matchCenter }: { matchCenter: MatchCenterResponse }) {
  const [regionCode, setRegionCode] = useState('US');
  const activeRegion =
    BROADCAST_PARTNERS.find((r) => r.code === regionCode) || BROADCAST_PARTNERS[0];

  const liveMatch = matchCenter.match;
  const hist = matchCenter.latestVerifiedHistorical;

  const networkLabel =
    liveMatch?.broadcastNetwork || hist.broadcastNetwork || 'TBA / Check Official NFL Schedule';
  const matchLabel = liveMatch
    ? `${liveMatch.awayTeam.name} at ${liveMatch.homeTeam.name}`
    : `${hist.awayTeam} at ${hist.homeTeam} (${hist.matchDate})`;

  return (
    <section className="border-t border-sky-200/80 py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-crimson-600">
              <Tv className="h-4 w-4" />
              Verified TV &amp; Streaming
            </div>
            <h2 className="mt-1 font-display text-2xl font-extrabold uppercase text-navy-950 sm:text-3xl">
              Where to Watch
            </h2>
          </div>

          <div className="flex flex-wrap rounded-xl border border-sky-200 bg-white p-1 shadow-sm">
            {BROADCAST_PARTNERS.map((r) => (
              <button
                key={r.code}
                type="button"
                onClick={() => setRegionCode(r.code)}
                className={`rounded-lg px-3 py-1.5 text-xs font-bold uppercase tracking-wider transition-colors ${
                  regionCode === r.code
                    ? 'bg-navy-700 text-white'
                    : 'text-slate-600 hover:text-navy-950'
                }`}
              >
                {r.region}
              </button>
            ))}
          </div>
        </div>

        <div className="editorial-card mb-6 flex flex-col justify-between gap-4 rounded-2xl p-5 sm:flex-row sm:items-center sm:p-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-skylight-600">
              {matchLabel}
            </span>
            <h3 className="mt-1 font-display text-2xl font-extrabold uppercase text-navy-950">
              Broadcast Network: {networkLabel}
            </h3>
          </div>
          <span className="inline-flex items-center gap-1.5 self-start rounded-lg bg-skylight-100 px-3 py-1.5 text-xs font-bold text-navy-900 sm:self-center">
            <Globe2 className="h-4 w-4 text-skylight-600" />
            Verified Official Partners
          </span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {activeRegion.partners.map((p) => (
            <div key={p.network} className="editorial-card rounded-xl p-5">
              <div className="text-xs font-bold uppercase tracking-wider text-crimson-600">
                {p.package}
              </div>
              <h4 className="mt-1 font-display text-xl font-bold uppercase text-navy-950">
                {p.network}
              </h4>
              <p className="mt-2 text-xs text-slate-700">
                <strong className="text-navy-950">Streaming:</strong> {p.streaming}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">{p.notes}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

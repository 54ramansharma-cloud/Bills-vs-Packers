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
    <section className="border-t border-slate-800/80 py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-turf-400">
              <Tv className="h-4 w-4" />
              Verified TV &amp; Streaming
            </div>
            <h2 className="mt-1 font-display text-2xl font-extrabold uppercase text-white sm:text-3xl">
              Where to Watch
            </h2>
          </div>

          <div className="flex flex-wrap rounded-xl border border-slate-700/80 bg-navy-900 p-1">
            {BROADCAST_PARTNERS.map((r) => (
              <button
                key={r.code}
                type="button"
                onClick={() => setRegionCode(r.code)}
                className={`rounded-lg px-3 py-1.5 text-xs font-bold uppercase tracking-wider transition-colors ${
                  regionCode === r.code
                    ? 'bg-turf-900 text-emerald-200 ring-1 ring-turf-500/40'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {r.region}
              </button>
            ))}
          </div>
        </div>

        <div className="editorial-card mb-6 flex flex-col justify-between gap-4 rounded-2xl p-5 sm:flex-row sm:items-center sm:p-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-turf-400">
              {matchLabel}
            </span>
            <h3 className="mt-1 font-display text-2xl font-extrabold uppercase text-white">
              Broadcast Network: {networkLabel}
            </h3>
          </div>
          <span className="inline-flex items-center gap-1.5 self-start rounded-lg border border-turf-500/40 bg-turf-950 px-3 py-1.5 text-xs font-semibold text-emerald-200 sm:self-center">
            <Globe2 className="h-4 w-4 text-turf-400" />
            Verified Official Partners
          </span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {activeRegion.partners.map((p) => (
            <div key={p.network} className="editorial-card rounded-xl p-5">
              <div className="text-xs font-bold uppercase tracking-wider text-turf-400">
                {p.package}
              </div>
              <h4 className="mt-1 font-display text-xl font-bold uppercase text-white">
                {p.network}
              </h4>
              <p className="mt-2 text-xs text-slate-300">
                <strong className="text-white">Streaming:</strong> {p.streaming}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-slate-400">{p.notes}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

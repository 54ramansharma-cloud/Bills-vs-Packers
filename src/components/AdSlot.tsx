import React from 'react';

type AdPlacement = 'header' | 'in-article' | 'sidebar' | 'footer';

interface AdSlotProps {
  placement: AdPlacement;
  className?: string;
}

const SLOT_LABELS: Record<AdPlacement, { label: string; sizeClass: string; dimensions: string }> = {
  header: {
    label: 'Header Ad Slot',
    sizeClass: 'min-h-[72px]',
    dimensions: '728×90 / Responsive Leaderboard',
  },
  'in-article': {
    label: 'In-Article Ad Slot',
    sizeClass: 'min-h-[110px]',
    dimensions: 'Responsive Fluid Unit',
  },
  sidebar: {
    label: 'Sidebar Ad Slot',
    sizeClass: 'min-h-[250px]',
    dimensions: '300×250 Medium Rectangle',
  },
  footer: {
    label: 'Footer Ad Slot',
    sizeClass: 'min-h-[72px]',
    dimensions: '728×90 / Responsive Leaderboard',
  },
};

export function AdSlot({ placement, className = '' }: AdSlotProps) {
  const adsenseClient = (process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID || '').trim();
  const cfg = SLOT_LABELS[placement];

  return (
    <aside
      aria-label={`Advertisement — ${cfg.label}`}
      className={`mx-auto w-full max-w-7xl ${className}`}
    >
      <div
        className={`flex flex-col items-center justify-center rounded-xl border border-dashed border-sky-300 bg-skylight-50 px-4 py-3 text-center ${cfg.sizeClass}`}
      >
        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-skylight-600">
          Advertisement • {cfg.label}
        </span>
        {adsenseClient ? (
          <ins
            className="adsbygoogle mt-1 block w-full"
            data-ad-client={adsenseClient}
            data-ad-format="auto"
            data-full-width-responsive="true"
          />
        ) : (
          <p className="mt-1 text-xs text-slate-500">
            Reserved sponsor placement ({cfg.dimensions})
          </p>
        )}
      </div>
    </aside>
  );
}

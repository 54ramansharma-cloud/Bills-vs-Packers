import type { Metadata } from 'next';
import Link from 'next/link';
import { buildPageMetadata, faqPageJsonLd, webPageJsonLd } from '@/lib/seo';
import { JsonLd } from '@/components/JsonLd';
import { LudoDiceGameClient } from '@/components/LudoDiceGameClient';
import { NativeAdBlock } from '@/components/NativeAdBlock';

export const metadata: Metadata = buildPageMetadata({
  title: 'Ludo 2-Dice 100 Point Battle & Bills vs Packers Sports Portal',
  description:
    'Play the 2-player Ludo 2-Dice 100-Point Battle with custom player names, photo upload, multi-color sides, and live dual scoreboard alongside NFL coverage.',
  path: '/',
  absoluteTitle: true,
});

const GAME_FAQS = [
  {
    question: 'How do you play the 2-Player Ludo Dice 100 Point game?',
    answer:
      'Wait for the game board to load, enter both player names, upload photos, pick each player’s color, and click Playing. Roll the 2 center Ludo dice and click either side to award those points (or tap any side directly for +1 point). First side to cross 100 points wins.',
  },
  {
    question: 'Can both players upload their own photo and pick custom colors?',
    answer:
      'Yes. Both Side 1 and Side 2 support custom names, local browser photo uploads, and 8 selectable color themes that can be edited before or during the match.',
  },
];

export default function HomePage() {
  const faqSchema = faqPageJsonLd(GAME_FAQS);

  return (
    <>
      <JsonLd
        data={webPageJsonLd(
          'Ludo 2-Dice 100 Point Battle | Bills vs Packers Portal',
          'Interactive 2-player dual-side Ludo 2-Dice 100-point scoreboard game with photo upload and custom colors.',
          '/',
        )}
      />
      {faqSchema && <JsonLd data={faqSchema} />}

      <LudoDiceGameClient />

      <NativeAdBlock />

      <section className="border-t border-sky-200/80 py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display text-2xl font-extrabold uppercase text-navy-950 sm:text-3xl">
              How to Play &amp; Quick Portal Links
            </h2>
            <div className="flex flex-wrap gap-2">
              <Link
                href="/live-score"
                className="rounded-lg bg-navy-800 px-3.5 py-2 text-xs font-bold uppercase tracking-wider text-white hover:bg-crimson-600"
              >
                NFL Live Score
              </Link>
              <Link
                href="/nfl-news"
                className="rounded-lg border border-sky-300 bg-white px-3.5 py-2 text-xs font-bold uppercase tracking-wider text-navy-900 hover:border-navy-700"
              >
                NFL News
              </Link>
            </div>
          </div>

          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {GAME_FAQS.map((faq) => (
              <div key={faq.question} className="editorial-card rounded-xl p-5">
                <h3 className="font-display text-lg font-bold text-navy-950">{faq.question}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

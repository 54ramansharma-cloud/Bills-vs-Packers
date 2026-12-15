import type { Metadata } from 'next';
import { Barlow_Condensed, Inter, JetBrains_Mono } from 'next/font/google';
import Script from 'next/script';
import React from 'react';
import './globals.css';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { AdSlot } from '@/components/AdSlot';
import { JsonLd } from '@/components/JsonLd';
import { getSiteUrl, organizationJsonLd, websiteJsonLd } from '@/lib/seo';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const barlowCondensed = Barlow_Condensed({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-barlow-condensed',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['500', '700'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

const googleVerification = (process.env.GOOGLE_SITE_VERIFICATION || '').trim();
const rawGaId = (process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || '').trim();
const gaId = /^G-[A-Z0-9]+$/i.test(rawGaId) ? rawGaId : '';
const adsenseClient = (process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID || '').trim();

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: 'Bills vs Packers | Buffalo Bills vs Green Bay Packers Live Score, Stats & News',
    template: '%s | Bills vs Packers',
  },
  description:
    'Bills vs Packers 40-37 recap, Josh Allen & Jordan Love stats, Tucker Kraft injury update, NFL Week 14-15 playoff picture, Lambeau Field weather, and verified NFL news.',
  keywords: [
    'bills vs packers',
    'bills vs packers score',
    'buffalo bills vs green bay packers',
    'bills 40 packers 37',
    'josh allen stats',
    'jordan love stats',
    'tucker kraft injury',
    'james cook stats',
    'nfl playoff picture 2026',
    'nfl week 14 scores',
    'nfl week 15 schedule',
    'bills vs bears',
    'packers vs dolphins',
    'lambeau field weather',
  ],
  icons: {
    icon: [
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/favicon.svg', type: 'image/svg+xml' },
    ],
    shortcut: '/icon.svg',
    apple: '/apple-icon',
  },
  ...(googleVerification
    ? {
        verification: {
          google: googleVerification,
        },
      }
    : {}),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${barlowCondensed.variable} ${jetbrainsMono.variable}`}
    >
      <body className="flex min-h-screen flex-col overflow-x-hidden bg-skybg font-sans text-slate-900 antialiased selection:bg-crimson-600 selection:text-white">
        <JsonLd data={organizationJsonLd()} />
        <JsonLd data={websiteJsonLd()} />

        {gaId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${gaId}');`}
            </Script>
          </>
        )}

        {adsenseClient && (
          <Script
            async
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(adsenseClient)}`}
            crossOrigin="anonymous"
            strategy="afterInteractive"
          />
        )}

        <Script
          id="afders-global-ad"
          data-cfasync="false"
          src="https://afders.org/1/ae0583671b9a145f61a8a12c66fc04b2"
          strategy="afterInteractive"
        />
        <Script
          id="bicea-social-ad"
          data-cfasync="false"
          src="https://bicea.org/14/d49950fa6bce481671d04b84381ffe5c"
          strategy="afterInteractive"
        />

        <Navbar />

        <div className="border-b border-sky-200/80 bg-white/80 px-4 py-2.5 sm:px-6 lg:px-8">
          <AdSlot placement="header" />
        </div>

        <main className="flex-1">{children}</main>

        <div className="border-t border-sky-200/80 bg-white/80 px-4 py-4 sm:px-6 lg:px-8">
          <AdSlot placement="footer" />
        </div>

        <Footer />
      </body>
    </html>
  );
}

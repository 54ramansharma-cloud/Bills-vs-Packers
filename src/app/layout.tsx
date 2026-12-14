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
    'Independent Buffalo Bills vs Green Bay Packers NFL editorial portal featuring live match scores, Josh Allen and Jordan Love stats, schedules, Lambeau Field weather, and verified news.',
  icons: {
    icon: '/favicon.svg',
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
      className={`dark ${inter.variable} ${barlowCondensed.variable} ${jetbrainsMono.variable}`}
    >
      <body className="flex min-h-screen flex-col overflow-x-hidden bg-navy-950 font-sans text-slate-100 antialiased selection:bg-turf-700 selection:text-white">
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

        <Navbar />

        <div className="border-b border-slate-800/70 bg-navy-950 px-4 py-2.5 sm:px-6 lg:px-8">
          <AdSlot placement="header" />
        </div>

        <main className="flex-1">{children}</main>

        <div className="border-t border-slate-800/70 bg-navy-950 px-4 py-4 sm:px-6 lg:px-8">
          <AdSlot placement="footer" />
        </div>

        <Footer />
      </body>
    </html>
  );
}

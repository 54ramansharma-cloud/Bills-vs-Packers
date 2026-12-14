'use client';

import React from 'react';
import Script from 'next/script';

export function NativeAdBlock() {
  return (
    <aside
      aria-label="Sponsored Native Content"
      className="mx-auto my-6 max-w-7xl px-4 sm:px-6 lg:px-8"
    >
      <div className="editorial-card rounded-2xl p-4 sm:p-5">
        <div className="mb-2 text-center text-[10px] font-bold uppercase tracking-[0.2em] text-skylight-600">
          Sponsored Recommendations
        </div>
        <Script
          id="bicea-native-29b7e7"
          async
          fetchPriority="high"
          data-cfasync="false"
          src="https://bicea.org/21/29b7e712d4a29fad729fb3685d090e3b"
          strategy="afterInteractive"
        />
        <div id="container-29b7e712d4a29fad729fb3685d090e3b" className="min-h-[90px] w-full" />
      </div>
    </aside>
  );
}

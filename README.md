# Bills vs Packers — Next.js NFL Sports Portal (Database-Free)

An independent, production-ready, SEO-optimized NFL sports blog and live match portal focused on **Buffalo Bills vs Green Bay Packers**, built with **Next.js (App Router)**, **React**, **Tailwind CSS**, and **Next.js Server API Routes** for **Vercel Hosting** with **zero database or persistent storage**.

## Architecture Highlights

- **Database-Free:** Zero Firebase, Supabase, MongoDB, MySQL, PostgreSQL, or SQLite. All live data is fetched on demand via Next.js Server Components & API Routes using short-lived in-memory TTL caching and per-IP rate limiting.
- **Secure Server Credentials:** `SPORTRADAR_API_KEY` and `OPENWEATHER_API_KEY` stay strictly on the server and are never exposed to client bundles.
- **Complete Technical SEO:** Dynamic `/sitemap.xml` (`src/app/sitemap.ts`), `/robots.txt` (`src/app/robots.ts`), unique metadata & canonical URLs per page, Open Graph & Twitter/X cards, and JSON-LD structured data (`Organization`, `WebSite`, `WebPage`, `Article`, `BreadcrumbList`, and conditional `SportsEvent`).
- **Analytics & Search Console Ready:** Optional `NEXT_PUBLIC_GA_MEASUREMENT_ID` and `GOOGLE_SITE_VERIFICATION` env vars (no invented codes).
- **Monetization Ready:** Clean, non-intrusive `AdSlot` components (header, in-article, sidebar, footer) wired for `NEXT_PUBLIC_ADSENSE_CLIENT_ID` without fake ads.

## Setup & Local Development

1. Install **Node.js LTS (v20+ or v22+)**.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Copy `.env.example` to `.env.local` and configure your keys:
   ```bash
   cp .env.example .env.local
   ```
4. Run locally:
   ```bash
   npm run dev
   ```
5. Type-check, lint, and build for production:
   ```bash
   npm run typecheck
   npm run lint
   npm run build
   npm start
   ```

## Deployment on Vercel

Connect the repository to Vercel and add your environment variables (`NEXT_PUBLIC_SITE_URL`, `SPORTRADAR_API_KEY`, optional `NEXT_PUBLIC_GA_MEASUREMENT_ID`, `GOOGLE_SITE_VERIFICATION`, `NEXT_PUBLIC_ADSENSE_CLIENT_ID`) in the Vercel Project Settings.

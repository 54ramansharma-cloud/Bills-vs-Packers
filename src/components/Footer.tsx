import React from 'react';
import Link from 'next/link';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-800/90 bg-obsidian text-slate-400">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="md:col-span-2">
            <Link
              href="/"
              className="inline-block font-display text-2xl font-bold uppercase tracking-wider text-white"
            >
              Bills <span className="text-turf-400">vs</span> Packers
            </Link>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-400">
              An independent American football editorial portal covering Buffalo Bills vs Green Bay
              Packers live match data, verified player statistics, schedules, Lambeau Field weather,
              and original analysis.
            </p>
            <div className="mt-4 rounded-xl border border-turf-700/40 bg-turf-950/60 p-3.5 text-xs leading-relaxed text-slate-300">
              <strong className="font-semibold text-emerald-300">Independent Disclaimer:</strong>{' '}
              This website is independently operated and is not affiliated with, endorsed by, or
              officially connected to the National Football League (NFL), the Buffalo Bills, or the
              Green Bay Packers.
            </div>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-widest text-white">
              Match &amp; Teams
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li><Link href="/live-score" className="hover:text-white">Live Score</Link></li>
              <li><Link href="/match-preview" className="hover:text-white">Match Preview</Link></li>
              <li><Link href="/match-results" className="hover:text-white">Match Results</Link></li>
              <li><Link href="/player-statistics" className="hover:text-white">Player Statistics</Link></li>
              <li><Link href="/team-comparison" className="hover:text-white">Team Comparison</Link></li>
              <li><Link href="/buffalo-bills" className="hover:text-white">Buffalo Bills</Link></li>
              <li><Link href="/green-bay-packers" className="hover:text-white">Green Bay Packers</Link></li>
              <li><Link href="/nfl-schedule" className="hover:text-white">NFL Schedule</Link></li>
              <li><Link href="/nfl-news" className="hover:text-white">NFL News</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-widest text-white">
              Company &amp; Policies
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li><Link href="/about-us" className="hover:text-white">About Us</Link></li>
              <li><Link href="/contact-us" className="hover:text-white">Contact Us</Link></li>
              <li><Link href="/privacy-policy" className="hover:text-white">Privacy Policy</Link></li>
              <li><Link href="/terms-and-conditions" className="hover:text-white">Terms and Conditions</Link></li>
              <li><Link href="/disclaimer" className="hover:text-white">Disclaimer</Link></li>
              <li><Link href="/cookie-policy" className="hover:text-white">Cookie Policy</Link></li>
              <li><a href="/sitemap.xml" className="hover:text-white">XML Sitemap</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-slate-800/80 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>&copy; {year} Bills vs Packers Portal. Independently operated sports publication.</p>
          <p>All third-party trademarks belong to their respective owners.</p>
        </div>
      </div>
    </footer>
  );
}

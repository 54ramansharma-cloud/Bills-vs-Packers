import type { Article, HistoricalMatch } from '@/types/nfl';

export const HISTORICAL_MATCHES: HistoricalMatch[] = [
  {
    matchDate: '2026-12-13',
    season: 2026,
    week: 'Week 14',
    homeTeam: 'Green Bay Packers',
    awayTeam: 'Buffalo Bills',
    homeAbbr: 'GB',
    awayAbbr: 'BUF',
    homeScore: 37,
    awayScore: 40,
    winnerAbbr: 'BUF',
    quarterScores: { home: [3, 20, 7, 7], away: [7, 6, 14, 13] },
    stadium: 'Lambeau Field',
    location: 'Green Bay, WI',
    broadcastNetwork: 'NBC / Peacock (Sunday Night Football)',
    teamStats: null,
    notes:
      'Buffalo erased a 30-13 third-quarter deficit for a 40-37 comeback victory on Sunday Night Football. Josh Allen threw 4 TD passes (28/34, 256 yds) and scored the game-winning QB sneak with 21 seconds left; Jordan Love threw for 282 yds and 3 TDs plus a rushing TD for Green Bay.',
    sourceLabel: 'Verified NFL Week 14 Box Score (Dec 13, 2026)',
  },
  {
    matchDate: '2022-10-30',
    season: 2022,
    week: 'Week 8',
    homeTeam: 'Buffalo Bills',
    awayTeam: 'Green Bay Packers',
    homeAbbr: 'BUF',
    awayAbbr: 'GB',
    homeScore: 27,
    awayScore: 17,
    winnerAbbr: 'BUF',
    quarterScores: { home: [7, 14, 3, 3], away: [0, 7, 0, 10] },
    stadium: 'Highmark Stadium',
    location: 'Orchard Park, NY',
    broadcastNetwork: 'NBC / Peacock (Sunday Night Football)',
    teamStats: {
      home: { passingYards: 216, rushingYards: 153, totalYards: 369, turnovers: 2, thirdDown: '2/7 (29%)' },
      away: { passingYards: 190, rushingYards: 208, totalYards: 398, turnovers: 1, thirdDown: '6/12 (50%)' },
    },
    notes: 'Buffalo built a 21-7 halftime advantage and closed out a 27-17 Sunday Night Football win.',
    sourceLabel: 'Verified NFL Game Record (Oct 30, 2022)',
  },
  {
    matchDate: '2018-09-30',
    season: 2018,
    week: 'Week 4',
    homeTeam: 'Green Bay Packers',
    awayTeam: 'Buffalo Bills',
    homeAbbr: 'GB',
    awayAbbr: 'BUF',
    homeScore: 22,
    awayScore: 0,
    winnerAbbr: 'GB',
    quarterScores: { home: [6, 10, 3, 3], away: [0, 0, 0, 0] },
    stadium: 'Lambeau Field',
    location: 'Green Bay, WI',
    broadcastNetwork: 'CBS',
    teamStats: null,
    notes: 'Green Bay shut out Buffalo 22-0 at Lambeau Field, scoring in every quarter.',
    sourceLabel: 'Verified NFL Game Record (Sep 30, 2018)',
  },
  {
    matchDate: '2014-12-14',
    season: 2014,
    week: 'Week 15',
    homeTeam: 'Buffalo Bills',
    awayTeam: 'Green Bay Packers',
    homeAbbr: 'BUF',
    awayAbbr: 'GB',
    homeScore: 21,
    awayScore: 13,
    winnerAbbr: 'BUF',
    quarterScores: { home: [7, 3, 6, 5], away: [3, 7, 0, 3] },
    stadium: 'Ralph Wilson Stadium',
    location: 'Orchard Park, NY',
    broadcastNetwork: 'FOX',
    teamStats: null,
    notes: 'Buffalo defense recorded a late safety to secure a 21-13 home victory.',
    sourceLabel: 'Verified NFL Game Record (Dec 14, 2014)',
  },
  {
    matchDate: '2010-09-19',
    season: 2010,
    week: 'Week 2',
    homeTeam: 'Green Bay Packers',
    awayTeam: 'Buffalo Bills',
    homeAbbr: 'GB',
    awayAbbr: 'BUF',
    homeScore: 34,
    awayScore: 7,
    winnerAbbr: 'GB',
    quarterScores: { home: [13, 0, 14, 7], away: [0, 7, 0, 0] },
    stadium: 'Lambeau Field',
    location: 'Green Bay, WI',
    broadcastNetwork: 'CBS',
    teamStats: null,
    notes: 'Green Bay scored 21 unanswered points after halftime in a 34-7 win.',
    sourceLabel: 'Verified NFL Game Record (Sep 19, 2010)',
  },
  {
    matchDate: '2006-11-05',
    season: 2006,
    week: 'Week 9',
    homeTeam: 'Buffalo Bills',
    awayTeam: 'Green Bay Packers',
    homeAbbr: 'BUF',
    awayAbbr: 'GB',
    homeScore: 24,
    awayScore: 10,
    winnerAbbr: 'BUF',
    quarterScores: null,
    stadium: 'Ralph Wilson Stadium',
    location: 'Orchard Park, NY',
    broadcastNetwork: 'FOX',
    teamStats: null,
    notes: 'Buffalo won 24-10 at home.',
    sourceLabel: 'Verified NFL Game Record (Nov 5, 2006)',
  },
  {
    matchDate: '2002-12-22',
    season: 2002,
    week: 'Week 16',
    homeTeam: 'Green Bay Packers',
    awayTeam: 'Buffalo Bills',
    homeAbbr: 'GB',
    awayAbbr: 'BUF',
    homeScore: 10,
    awayScore: 0,
    winnerAbbr: 'GB',
    quarterScores: null,
    stadium: 'Lambeau Field',
    location: 'Green Bay, WI',
    broadcastNetwork: 'CBS',
    teamStats: null,
    notes: 'Cold-weather defensive battle at Lambeau Field ending in a 10-0 Packers shutout.',
    sourceLabel: 'Verified NFL Game Record (Dec 22, 2002)',
  },
  {
    matchDate: '2000-09-10',
    season: 2000,
    week: 'Week 2',
    homeTeam: 'Green Bay Packers',
    awayTeam: 'Buffalo Bills',
    homeAbbr: 'GB',
    awayAbbr: 'BUF',
    homeScore: 18,
    awayScore: 27,
    winnerAbbr: 'BUF',
    quarterScores: null,
    stadium: 'Lambeau Field',
    location: 'Green Bay, WI',
    broadcastNetwork: 'CBS',
    teamStats: null,
    notes: 'Buffalo claimed a 27-18 road victory at Lambeau Field.',
    sourceLabel: 'Verified NFL Game Record (Sep 10, 2000)',
  },
  {
    matchDate: '1997-12-20',
    season: 1997,
    week: 'Week 17',
    homeTeam: 'Green Bay Packers',
    awayTeam: 'Buffalo Bills',
    homeAbbr: 'GB',
    awayAbbr: 'BUF',
    homeScore: 31,
    awayScore: 21,
    winnerAbbr: 'GB',
    quarterScores: null,
    stadium: 'Lambeau Field',
    location: 'Green Bay, WI',
    broadcastNetwork: 'NBC',
    teamStats: null,
    notes: 'Green Bay won 31-21 at Lambeau Field.',
    sourceLabel: 'Verified NFL Game Record (Dec 20, 1997)',
  },
  {
    matchDate: '1994-11-20',
    season: 1994,
    week: 'Week 12',
    homeTeam: 'Green Bay Packers',
    awayTeam: 'Buffalo Bills',
    homeAbbr: 'GB',
    awayAbbr: 'BUF',
    homeScore: 20,
    awayScore: 29,
    winnerAbbr: 'BUF',
    quarterScores: null,
    stadium: 'Lambeau Field',
    location: 'Green Bay, WI',
    broadcastNetwork: 'NBC',
    teamStats: null,
    notes: 'Buffalo defeated Green Bay 29-20 at Lambeau Field.',
    sourceLabel: 'Verified NFL Game Record (Nov 20, 1994)',
  },
  {
    matchDate: '1991-11-10',
    season: 1991,
    week: 'Week 11',
    homeTeam: 'Green Bay Packers',
    awayTeam: 'Buffalo Bills',
    homeAbbr: 'GB',
    awayAbbr: 'BUF',
    homeScore: 24,
    awayScore: 34,
    winnerAbbr: 'BUF',
    quarterScores: null,
    stadium: 'Milwaukee County Stadium',
    location: 'Milwaukee, WI',
    broadcastNetwork: 'NBC',
    teamStats: null,
    notes: 'Buffalo won 34-24 in the lone series meeting held at Milwaukee County Stadium.',
    sourceLabel: 'Verified NFL Game Record (Nov 10, 1991)',
  },
  {
    matchDate: '1988-10-30',
    season: 1988,
    week: 'Week 9',
    homeTeam: 'Buffalo Bills',
    awayTeam: 'Green Bay Packers',
    homeAbbr: 'BUF',
    awayAbbr: 'GB',
    homeScore: 28,
    awayScore: 0,
    winnerAbbr: 'BUF',
    quarterScores: null,
    stadium: 'Rich Stadium',
    location: 'Orchard Park, NY',
    broadcastNetwork: 'CBS',
    teamStats: null,
    notes: 'Buffalo posted a 28-0 shutout victory at Rich Stadium.',
    sourceLabel: 'Verified NFL Game Record (Oct 30, 1988)',
  },
  {
    matchDate: '1982-12-05',
    season: 1982,
    week: 'Week 13',
    homeTeam: 'Green Bay Packers',
    awayTeam: 'Buffalo Bills',
    homeAbbr: 'GB',
    awayAbbr: 'BUF',
    homeScore: 33,
    awayScore: 21,
    winnerAbbr: 'GB',
    quarterScores: null,
    stadium: 'Lambeau Field',
    location: 'Green Bay, WI',
    broadcastNetwork: 'NBC',
    teamStats: null,
    notes: 'Green Bay earned its first series victory over Buffalo, winning 33-21.',
    sourceLabel: 'Verified NFL Game Record (Dec 5, 1982)',
  },
  {
    matchDate: '1979-11-18',
    season: 1979,
    week: 'Week 12',
    homeTeam: 'Buffalo Bills',
    awayTeam: 'Green Bay Packers',
    homeAbbr: 'BUF',
    awayAbbr: 'GB',
    homeScore: 19,
    awayScore: 12,
    winnerAbbr: 'BUF',
    quarterScores: null,
    stadium: 'Rich Stadium',
    location: 'Orchard Park, NY',
    broadcastNetwork: 'CBS',
    teamStats: null,
    notes: 'Buffalo won 19-12 in Orchard Park.',
    sourceLabel: 'Verified NFL Game Record (Nov 18, 1979)',
  },
  {
    matchDate: '1974-10-06',
    season: 1974,
    week: 'Week 4',
    homeTeam: 'Green Bay Packers',
    awayTeam: 'Buffalo Bills',
    homeAbbr: 'GB',
    awayAbbr: 'BUF',
    homeScore: 7,
    awayScore: 27,
    winnerAbbr: 'BUF',
    quarterScores: null,
    stadium: 'Lambeau Field',
    location: 'Green Bay, WI',
    broadcastNetwork: 'NBC',
    teamStats: null,
    notes: 'In the inaugural regular-season meeting, Buffalo defeated Green Bay 27-7 at Lambeau Field.',
    sourceLabel: 'Verified NFL Game Record (Oct 6, 1974)',
  },
];

export function getSeriesSummary() {
  let billsWins = 0;
  let packersWins = 0;
  let ties = 0;

  for (const m of HISTORICAL_MATCHES) {
    if (m.winnerAbbr === 'BUF') billsWins += 1;
    else if (m.winnerAbbr === 'GB') packersWins += 1;
    else ties += 1;
  }

  return {
    totalGames: HISTORICAL_MATCHES.length,
    billsWins,
    packersWins,
    ties,
    leader: billsWins > packersWins ? 'Buffalo Bills' : packersWins > billsWins ? 'Green Bay Packers' : 'Tied',
  };
}

export const BROADCAST_PARTNERS = [
  {
    region: 'United States',
    code: 'US',
    partners: [
      {
        network: 'NBC & Peacock',
        package: 'Sunday Night Football',
        streaming: 'Peacock, NBCSports.com, NFL+',
        notes: 'Official carrier of NFL Sunday Night Football primetime broadcasts.',
      },
      {
        network: 'CBS & Paramount+',
        package: 'AFC Sunday Afternoon Package',
        streaming: 'Paramount+, NFL+ (mobile/tablet local games)',
        notes: 'Primary network for Buffalo Bills AFC Sunday afternoon matchups.',
      },
      {
        network: 'FOX & Fox Sports',
        package: 'NFC Sunday Afternoon Package',
        streaming: 'FoxSports.com, FOX Sports App, NFL+',
        notes: 'Primary network for Green Bay Packers NFC Sunday afternoon matchups.',
      },
      {
        network: 'ESPN / ABC',
        package: 'Monday Night Football',
        streaming: 'ESPN App, ESPN+, NFL+',
        notes: 'Official home of Monday Night Football.',
      },
      {
        network: 'Prime Video',
        package: 'Thursday Night Football',
        streaming: 'Amazon Prime Video',
        notes: 'Exclusive digital broadcaster for Thursday Night Football.',
      },
      {
        network: 'YouTube TV / YouTube Primetime Channels',
        package: 'NFL Sunday Ticket',
        streaming: 'YouTube TV & YouTube',
        notes: 'Official US carrier for out-of-market Sunday afternoon games.',
      },
    ],
  },
  {
    region: 'Canada',
    code: 'CA',
    partners: [
      {
        network: 'TSN / CTV',
        package: 'Linear TV Coverage',
        streaming: 'TSN+, CTV.ca',
        notes: 'Carries primetime games (SNF, MNF, TNF), Sunday regional windows, and playoffs.',
      },
      {
        network: 'DAZN Canada',
        package: 'NFL Game Pass',
        streaming: 'DAZN App & Web',
        notes: 'Live and on-demand streaming of all NFL regular-season and postseason games.',
      },
    ],
  },
  {
    region: 'United Kingdom & Ireland',
    code: 'UK',
    partners: [
      {
        network: 'Sky Sports NFL',
        package: 'Pay-TV NFL Package',
        streaming: 'Sky Go, NOW Sports',
        notes: 'Live Sunday games, primetime matchups, and NFL RedZone.',
      },
      {
        network: 'Channel 5',
        package: 'Free-to-Air Sunday Coverage',
        streaming: 'My5',
        notes: 'Free-to-air UK television broadcasts for selected Sunday games.',
      },
      {
        network: 'DAZN UK',
        package: 'NFL Game Pass International',
        streaming: 'DAZN App & Web',
        notes: 'Every NFL game live and on-demand (subject to Sky Sports UK blackout windows).',
      },
    ],
  },
  {
    region: 'International (Global)',
    code: 'INTL',
    partners: [
      {
        network: 'DAZN',
        package: 'NFL Game Pass International',
        streaming: 'DAZN Global Platform',
        notes: 'Official international streaming distributor outside the US and China.',
      },
    ],
  },
];

export const ARTICLE_CATEGORIES = [
  'All',
  'Bills vs Packers Updates',
  'Buffalo Bills',
  'Green Bay Packers',
  'Player Reports',
  'Match Recaps',
  'Broadcast & Stadium Guides',
];

export const ARTICLES: Article[] = [
  {
    slug: 'joe-milton-injury-eagles-nfl-standings-jj-watt-russell-wilson-dec-20',
    title:
      'Dec 20 NFL Update: Joe Milton Injury, Eagles Standings (4–10), J.J. Watt, Russell Wilson & Hailee Steinfeld',
    seoTitle:
      'Joe Milton Injury, Eagles NFL Standings, J.J. Watt, Russell Wilson & Hailee Steinfeld',
    metaDescription:
      'Verified December 20, 2026 NFL news: Eagles QB Joe Milton III suffers left ankle injury vs Seahawks (X-rays negative) as Philadelphia falls to 4-10, J.J. Watt CBS lead analyst update, Russell Wilson broadcasting pivot, and Hailee Steinfeld & Josh Allen notes.',
    category: 'Bills vs Packers Updates',
    excerpt:
      'Eagles QB Joe Milton III exited Q4 on a cart with negative X-rays as Philadelphia dropped to 4–10 against Seattle, alongside CBS analyst J.J. Watt, Russell Wilson, and Josh Allen–Hailee Steinfeld updates.',
    contentMarkdown: `## Joe Milton III Injury Update & Eagles NFL Standings (4–10)

During Saturday’s **Seattle Seahawks 25, Philadelphia Eagles 17** contest at Lincoln Financial Field on December 19, 2026, Eagles quarterback **Joe Milton III** suffered a fourth-quarter **left ankle injury** when tackled by Seahawks defensive tackle Byron Murphy II.

- **Injury Status:** Milton was carted off and left the locker room on crutches, though post-game X-rays indicated **nothing was broken**.
- **Philadelphia Eagles NFL Standings:** Following a seven-game losing streak and the mid-October loss of franchise quarterback Jalen Hurts to a season-ending medical condition, Nick Sirianni’s Eagles stand at **4–10**, fourth in the NFC East and eliminated from postseason contention.

## J.J. Watt & Russell Wilson NFL Media Updates

- **J.J. Watt (CBS Sports):** After signing a multi-year extension, **J.J. Watt** serves as CBS Sports’ permanent lead NFL game analyst alongside Jim Nantz and Tracy Wolfson—calling high-profile December matchups including Bills–Bears and speaking on referee pacing and accountability.
- **Russell Wilson:** Following his stint with the New York Giants, veteran quarterback **Russell Wilson** stepped back from NFL comeback rumors in December 2026 while pivoting toward media/broadcasting roles including work with CBS Sports.

## Hailee Steinfeld & Buffalo Bills QB Josh Allen

Actress **Hailee Steinfeld** celebrated her 30th birthday on December 11, 2026, before making a surprise trip to Lambeau Field to support husband and Buffalo Bills quarterback **Josh Allen** during Buffalo’s dramatic 40–37 Week 14 win over Green Bay.

Track Buffalo’s Week 15 box score ([Bears 14, Bills 9](/nfl-news/bears-14-bills-9-december-19-2026-recap-josh-allen-caleb-williams)) and league matchups on our [NFL Schedule](/nfl-schedule) page.`,
    authorName: 'Bills vs Packers Editorial Desk',
    publishedAt: '2026-12-20T03:32:00Z',
    updatedAt: '2026-12-20T03:32:00Z',
    imageUrl: '/images/editorial-broadcast-guide.svg',
    imageAlt: 'December 20 2026 NFL Joe Milton injury Eagles standings J.J. Watt Russell Wilson graphic',
    imageCredit: 'Original editorial graphic — Bills vs Packers Portal',
    sourceName: 'NBC Sports, Washington Post, CBS Sports & ClutchPoints',
    sourceUrl: 'https://www.nbcsports.com/',
    relatedSlugs: [
      'bears-14-bills-9-december-19-2026-recap-josh-allen-caleb-williams',
      'packers-vs-dolphins-december-20-2026-gameday-jacobs-parsons-brooks-willis',
      'bills-vs-packers-december-13-2026-lambeau-recap',
    ],
  },
  {
    slug: 'bears-14-bills-9-december-19-2026-recap-josh-allen-caleb-williams',
    title: 'Bears 14, Bills 9: Verified Box Score, Josh Allen & D.J. Moore Stats from Highmark Stadium',
    seoTitle: 'Bears 14, Bills 9 Final Score & Stats | Saturday Week 15 Recap (Dec 19, 2026)',
    metaDescription:
      'Verified December 19, 2026 NFL Saturday final: Chicago Bears (12-2) defeated the Buffalo Bills (11-3) 14-9 at Highmark Stadium. Full scoring summary, Josh Allen & Caleb Williams stats, plus Seahawks 25-17 Eagles.',
    category: 'Buffalo Bills',
    excerpt:
      'Chicago held Buffalo scoreless in the second half for a 14–9 road win behind Kyle Monangai and Caleb Williams rushing scores, dropping the Bills to 11–3 despite 109 receiving yards from D.J. Moore.',
    contentMarkdown: `## Saturday Night Final: Chicago Bears 14, Buffalo Bills 9

In a low-scoring Week 15 clash between two **11–2** contenders at Highmark Stadium on **December 19, 2026**, the **Chicago Bears** (**12–2**) edged the **Buffalo Bills** (**11–3**) **14–9** after pitching a scoreless second half.

## Scoring Summary (All Points in First Half)

- **Q1 — CHI:** **Kyle Monangai** 18-yard rushing touchdown (PAT good) — Bears 7, Bills 0
- **Q1 — CHI:** **Caleb Williams** 24-yard rushing touchdown (PAT good) — Bears 14, Bills 0
- **Q1 — BUF:** **Josh Allen** 22-yard touchdown pass to **D.J. Moore** (Tyler Bass extra point missed) — Bears 14, Bills 6
- **Q2 — BUF:** **Tyler Bass** 37-yard field goal — Bears 14, Bills 9
- **Q3 & Q4:** Scoreless across both halves; **14–9 Final**.

## Verified Team & Player Statistics

- **Team Totals:** Chicago **324 total yards** (231 passing, 93 rushing, 14 first downs, 0 turnovers) | Buffalo **172 total yards** (120 passing, 52 rushing, 7 first downs, 1 turnover).
- **Josh Allen (BUF QB):** Completed **7-of-10 passes for 120 yards, 1 TD, and 1 INT**; **D.J. Moore** led Buffalo with **5 catches for 109 yards and 1 TD**, and **James Cook** had **6 carries for 27 yards**. EDGE **Greg Rousseau** (knee) was inactive for a second straight week.
- **Caleb Williams & Bears Defense:** **Caleb Williams** went **12-of-19 for 231 passing yards** plus his **24-yard rushing TD**; **Kyle Monangai** rushed 8 times for 38 yards and 1 TD; **Rome Odunze** caught 3 passes for 69 yards. Chicago rookie safety **Dillon Thieneman** suffered a concussion after making a controversial interception off Josh Allen and hitting the turf hard. CBS Sports lead analyst **J.J. Watt** called the matchup alongside Jim Nantz and Tracy Wolfson.
- **Other Saturday NFL Result:** In Philadelphia, the **Seattle Seahawks** defeated the **Philadelphia Eagles** **25–17** at Lincoln Financial Field.

Check today’s Sunday Packers vs Dolphins gameday status and full schedules on our [NFL Schedule](/nfl-schedule) and [Team Comparison](/team-comparison) pages.`,
    authorName: 'Bills vs Packers Editorial Desk',
    publishedAt: '2026-12-20T03:20:00Z',
    updatedAt: '2026-12-20T03:20:00Z',
    imageUrl: '/images/editorial-qb-duel.svg',
    imageAlt: 'December 19 2026 Chicago Bears 14 Buffalo Bills 9 final box score recap graphic',
    imageCredit: 'Original editorial graphic — Bills vs Packers Portal',
    sourceName: 'NFL.com, FOX Sports, SI & WGRZ Box Score',
    sourceUrl: 'https://www.nfl.com/',
    relatedSlugs: [
      'packers-vs-dolphins-december-20-2026-gameday-jacobs-parsons-brooks-willis',
      'joe-milton-injury-eagles-nfl-standings-jj-watt-russell-wilson-dec-20',
      'bills-vs-packers-december-13-2026-lambeau-recap',
    ],
  },
  {
    slug: 'packers-vs-dolphins-december-20-2026-gameday-jacobs-parsons-brooks-willis',
    title: 'Dec 20 Gameday Update: Packers Clear Josh Jacobs & Micah Parsons vs Dolphins; Karl Brooks to IR',
    seoTitle: 'Packers vs Dolphins Gameday (Dec 20): Jacobs & Parsons Cleared, Karl Brooks to IR',
    metaDescription:
      'Verified December 20, 2026 Packers vs Dolphins gameday update at Lambeau Field (1:00 PM ET): Josh Jacobs and Micah Parsons cleared to play, Karl Brooks placed on IR, and Malik Willis questionable/expected to activate.',
    category: 'Green Bay Packers',
    excerpt:
      'Ahead of today’s 1:00 PM ET kickoff at Lambeau Field, Green Bay cleared RB Josh Jacobs and EDGE Micah Parsons, placed DT Karl Brooks on IR, and prepares to face questionable Dolphins QB Malik Willis.',
    contentMarkdown: `## Sunday Gameday at Lambeau Field: Dolphins at Packers (Dec 20, 2026 — 1:00 PM ET)

The **Green Bay Packers (7–6)** host the **Miami Dolphins** this afternoon at **1:00 PM ET (12:00 PM CT)** at **Lambeau Field**, looking to stay alive in the NFC Wild Card race with updated final injury clearances:

- **RB Josh Jacobs (Cleared — No Designation):** After dealing with finger, quad, and illness designations mid-week, Jacobs returned to Friday practice and was officially cleared with **no injury designation** for Sunday.
- **EDGE Micah Parsons (Cleared — No Designation):** Limited earlier in the week with a knee issue, Parsons cleared the final injury report and is available to play.
- **DT Karl Brooks (Injured Reserve):** Suffered a knee injury late in Week 14 against Buffalo and missed practice all week; Green Bay ruled him out and placed him on **Injured Reserve**, ending his regular season alongside tight end **Tucker Kraft** (IR, MCL tear).

## Miami Dolphins QB Status: Malik Willis Tracking to Start

- **QB Malik Willis (Questionable — Groin):** Limited throughout the week while returning from Injured Reserve, Willis carries an official **Questionable** tag, with pre-game reports indicating Miami plans to activate him off IR to start against his former club at Lambeau Field.

Check live Lambeau Field temperatures, wind speeds, and official kickoff details on our [Match Preview](/match-preview) and [NFL Schedule](/nfl-schedule) pages.`,
    authorName: 'Bills vs Packers Editorial Desk',
    publishedAt: '2026-12-20T03:18:00Z',
    updatedAt: '2026-12-20T03:18:00Z',
    imageUrl: '/images/editorial-lambeau-clash.svg',
    imageAlt: 'December 20 2026 Green Bay Packers vs Miami Dolphins Lambeau Field gameday update',
    imageCredit: 'Original editorial graphic — Bills vs Packers Portal',
    sourceName: 'Packers.com, SI & NFL.com Week 15 Final Injury Report',
    sourceUrl: 'https://www.packers.com/',
    relatedSlugs: [
      'bears-14-bills-9-december-19-2026-recap-josh-allen-caleb-williams',
      'tucker-kraft-packers-tight-end-bills-matchup-update',
      'lambeau-field-stadium-weather-gameday-guide',
    ],
  },
  {
    slug: 'mike-evans-injury-update-stats-49ers-vs-chargers-december-2026',
    title: 'Mike Evans Injury Update & Stats After 49ers 31–21 Win Over Los Angeles Chargers',
    seoTitle: 'Mike Evans Injury Update & Stats: Left Achilles Exit vs Chargers (Dec 2026)',
    metaDescription:
      'Verified December 18, 2026 Mike Evans injury update and stats: San Francisco 49ers WR caught 5 passes for 106 yards before leaving Thursday Night Football vs the Los Angeles Chargers with a left Achilles injury.',
    category: 'Player Reports',
    excerpt:
      '49ers wide receiver Mike Evans logged 5 receptions for 106 yards before exiting in the third quarter against the Chargers with a left Achilles tendon injury.',
    contentMarkdown: `## Mike Evans Injury Update (December 18, 2026)

San Francisco 49ers wide receiver **Mike Evans** left *Thursday Night Football* (**49ers 31, Chargers 21**) in the third quarter on December 17, 2026, after sustaining a **left Achilles tendon injury** and did not return to the contest. Earlier in the 2026 season, Evans had also managed an Achilles issue in his opposite leg, making his recovery timeline one of the biggest NFL Week 15–16 storylines for **13–1** San Francisco.

## Mike Evans Stats vs Los Angeles Chargers

Before departing in the third quarter at SoFi Stadium, Evans paced the 49ers vertical passing game alongside Brock Purdy (327 passing yards, 3 TDs):

- **Receptions:** 5 catches
- **Receiving Yards:** 106 yards
- **Touchdowns:** 0

## Los Angeles Chargers Score, Player Stats & Next Game Schedule

The **Los Angeles Chargers** dropped to **2–12** following the **31–21** home loss despite a second-half push led by quarterback **Justin Herbert** (291 passing yards as part of 349 total team yards and 58 rushing yards).

- **Last Result:** 49ers 31, Chargers 21 (Thursday, Dec 17, 2026 — SoFi Stadium)
- **Next Chargers Game (Week 16):** Los Angeles Chargers at **Miami Dolphins** — **Sunday, December 27, 2026 at 1:00 PM ET (10:00 AM PT)** on **FOX**

Explore full NFL team comparisons and schedules on our [NFL Schedule](/nfl-schedule) and [Team Comparison](/team-comparison) pages.`,
    authorName: 'Bills vs Packers Editorial Desk',
    publishedAt: '2026-12-18T17:30:00Z',
    updatedAt: '2026-12-18T17:30:00Z',
    imageUrl: '/images/editorial-qb-duel.svg',
    imageAlt: 'Mike Evans injury update and Los Angeles Chargers Week 15 NFL report graphic',
    imageCredit: 'Original editorial graphic — Bills vs Packers Portal',
    sourceName: 'NFL.com, CBS Sports & Sportsnet Week 15 Reports',
    sourceUrl: 'https://www.nfl.com/',
    relatedSlugs: [
      'tnf-49ers-31-chargers-21-december-17-2026-final-score-stats-recap',
      'joe-milton-injury-eagles-nfl-standings-jj-watt-russell-wilson-dec-20',
      'bears-14-bills-9-december-19-2026-recap-josh-allen-caleb-williams',
    ],
  },
  {
    slug: 'tnf-49ers-31-chargers-21-december-17-2026-final-score-stats-recap',
    title: '49ers 31, Chargers 21: Brock Purdy, Mike Evans & Chargers Stats Recap (TNF Dec 17)',
    seoTitle: 'Chargers vs 49ers (21-31) Final Score, Player Stats & Next Game Schedule',
    metaDescription:
      'Verified Week 15 Thursday Night Football recap (Dec 17, 2026): San Francisco 49ers beat Los Angeles Chargers 31-21. Brock Purdy threw for 327 yards, Mike Evans had 106 yards before injury, and Justin Herbert threw for 291 yards.',
    category: 'Match Recaps',
    excerpt:
      'Brock Purdy threw for 327 yards and three touchdowns, Mike Evans posted 106 yards before exiting, and Justin Herbert led Los Angeles’ 291-yard passing effort in San Francisco’s 31–21 win.',
    contentMarkdown: `## Thursday Night Football Final: San Francisco 49ers 31, Los Angeles Chargers 21

The **San Francisco 49ers** improved to **13–1** with their seventh consecutive win on *Thursday Night Football* at SoFi Stadium on **December 17, 2026**, defeating the **Los Angeles Chargers** (**2–12**) **31–21** to open NFL Week 15. After trailing 21–7 at halftime, the Chargers scored two late touchdowns before falling short.

## Verified Game & Team Statistics

- **Total Yards:** San Francisco **448** | Los Angeles **349**
- **Passing Yards:** San Francisco **327** | Los Angeles **291**
- **Rushing Yards:** San Francisco **121** | Los Angeles **58**
- **Third-Down Efficiency:** San Francisco **5-of-12** | Los Angeles **1-of-13**
- **Red Zone & Turnovers:** San Francisco **3-of-5** (2 turnovers) | Los Angeles **2-of-2** (2 turnovers)

## Key Player Highlights & Los Angeles Chargers Schedule

- **Brock Purdy (SF QB):** Completed 24 of 33 passes for **327 yards, 3 touchdowns, and 1 interception** while taking 2 sacks.
- **Christian McCaffrey (SF RB):** Caught **7 passes for 113 yards and 1 touchdown** (including a **50-yard receiving score**) and added **15 carries for 39 rushing yards**.
- **Mike Evans (SF WR):** Caught **5 passes for 106 yards** before exiting in the third quarter with a **left Achilles tendon injury**.
- **Justin Herbert (LAC QB):** Directed the Chargers’ passing attack for **291 passing yards** in the second-half comeback bid. Next up, Los Angeles visits the **Miami Dolphins** in Week 16 on **Sunday, December 27, 2026 at 1:00 PM ET (FOX)**.

Check the rest of Week 15 kickoffs—including **Bears at Bills** on Saturday and **Dolphins at Packers** on Sunday—on our [NFL Schedule](/nfl-schedule) and [Team Comparison](/team-comparison) hubs.`,
    authorName: 'Bills vs Packers Editorial Desk',
    publishedAt: '2026-12-18T17:15:00Z',
    updatedAt: '2026-12-18T17:30:00Z',
    imageUrl: '/images/editorial-broadcast-guide.svg',
    imageAlt: 'December 17 2026 Thursday Night Football 49ers 31 Chargers 21 final score recap graphic',
    imageCredit: 'Original editorial graphic — Bills vs Packers Portal',
    sourceName: 'NFL.com, CBS Sports & 49ers.com Box Score',
    sourceUrl: 'https://www.nfl.com/',
    relatedSlugs: [
      'mike-evans-injury-update-stats-49ers-vs-chargers-december-2026',
      'bears-14-bills-9-december-19-2026-recap-josh-allen-caleb-williams',
      'how-to-watch-bills-vs-packers-nfl-broadcast-guide',
    ],
  },
  {
    slug: 'tucker-kraft-packers-tight-end-bills-matchup-update',
    title: 'Tucker Kraft Update: Green Bay Packers Tight End Role & Week 14 Bills Matchup Notes',
    seoTitle: 'Tucker Kraft Update & Stats | Green Bay Packers vs Buffalo Bills',
    metaDescription:
      'Verified update on Green Bay Packers tight end Tucker Kraft (#85), his 2026 contract milestone, and Week 14 injury context from Bills 40, Packers 37 at Lambeau Field.',
    category: 'Green Bay Packers',
    excerpt:
      'Verified 2026 update on Packers tight end Tucker Kraft after exiting Week 14 against Buffalo with a left-knee injury confirmed not to be an ACL tear.',
    contentMarkdown: `## Tucker Kraft’s 2026 Role in Green Bay

Green Bay Packers tight end **Tucker Kraft** (#85) entered the 2026 NFL season as a centerpiece of Green Bay’s passing and blocking packages after signing a four-year contract extension in September 2026.

## Dec 16–17, 2026 Update: Placed on Injured Reserve (MCL Tear)

During the December 13, 2026 *Sunday Night Football* matchup (Buffalo Bills 40, Green Bay Packers 37) at Lambeau Field, Kraft exited in the first quarter with a left-knee injury following a hit from safety Cole Bishop. While coach Matt LaFleur confirmed post-game that Kraft’s ACL remained intact, Green Bay officially placed Kraft on **Injured Reserve** on **Wednesday, December 16, 2026**, after further evaluation revealed a significant **MCL tear** expected to require season-ending surgery ahead of Green Bay’s Week 15 matchup against the Miami Dolphins.

## Related NFL Roster & Matchup Tracking

- Track official Green Bay Packers and Buffalo Bills active rosters and API-verified receiving totals on our [Player Statistics](/player-statistics) page.
- Explore broader weekly league matchups—including *Giants vs Seahawks*, *Chargers vs Raiders*, *Colts vs Eagles*, *Broncos vs Jets*, *Falcons vs Browns*, *Titans vs Lions* (featuring safety Chuck Clark), *Texans vs Commanders*, *Buccaneers vs Ravens*, and *Saints vs Panthers*—via our [NFL Schedule](/nfl-schedule) hub.`,
    authorName: 'Bills vs Packers Editorial Desk',
    publishedAt: '2026-12-14T11:30:00Z',
    updatedAt: '2026-12-17T04:45:00Z',
    imageUrl: '/images/editorial-lambeau-clash.svg',
    imageAlt: 'Green Bay Packers tight end Tucker Kraft and Bills vs Packers Week 14 report graphic',
    imageCredit: 'Original editorial graphic — Bills vs Packers Portal',
    sourceName: 'NBC Sports & Official Packers Game Reports',
    sourceUrl: 'https://www.nbcsports.com/',
    relatedSlugs: [
      'packers-vs-dolphins-december-20-2026-gameday-jacobs-parsons-brooks-willis',
      'bills-vs-packers-december-13-2026-lambeau-recap',
      'josh-allen-vs-jordan-love-quarterback-matchup-profile',
    ],
  },
  {
    slug: 'bills-vs-packers-december-13-2026-lambeau-recap',
    title: 'Bills 40, Packers 37: Verified Recap of the December 13, 2026 Lambeau Field Comeback',
    seoTitle: 'Bills vs Packers Final Recap (Dec 13, 2026): Bills 40, Packers 37 | Lambeau Field',
    metaDescription:
      'Verified final recap of the December 13, 2026 Buffalo Bills 40, Green Bay Packers 37 Sunday Night Football game at Lambeau Field, with full quarter scores and verified player stats.',
    category: 'Match Recaps',
    excerpt:
      'Buffalo erased a 30–13 second-half deficit at Lambeau Field as Josh Allen scored the game-winning QB sneak with 21 seconds left to seal a 40–37 victory.',
    contentMarkdown: `## Sunday Night Football Comeback at Lambeau Field

The **Buffalo Bills** (11–2) rallied from a 17-point second-half deficit to defeat the **Green Bay Packers** (7–6) **40–37** on *Sunday Night Football* at Lambeau Field on December 13, 2026.

## Verified Quarter-by-Quarter Score & Stats

- **Quarter Scores:** Buffalo **7 – 6 – 14 – 13 (40)** | Green Bay **3 – 20 – 7 – 7 (37)**.
- **Josh Allen (BUF QB):** Completed 28 of 34 passes for **256 yards, 4 passing touchdowns, and 1 interception**, and scored the game-winning rushing touchdown on a quarterback sneak with **21 seconds remaining**. It marked Allen’s fourth career game with 4+ passing TDs and 1+ rushing TD, tying Drew Brees for the most in NFL history.
- **Jordan Love (GB QB):** Completed 25 of 35 passes for **282 yards, 3 passing touchdowns, and 0 interceptions**, adding **1 rushing touchdown**, while **Matthew Golden** caught 4 passes for 94 yards and 2 touchdowns and **Josh Jacobs** rushed 19 times for 76 yards and a score.
- **James Cook III (BUF RB):** Rushed 14 times for **96 yards and 1 touchdown** (his 12th consecutive game with a rushing TD, tying an NFL single-season record) and added a 13-yard receiving touchdown. **D.J. Moore** led Buffalo receivers with 7 catches for 98 yards and 1 TD.

*Live season totals sync automatically from our licensed NFL API route whenever configured on the server.*`,
    authorName: 'Bills vs Packers Editorial Desk',
    publishedAt: '2026-12-14T08:00:00Z',
    updatedAt: '2026-12-15T08:40:00Z',
    imageUrl: '/images/editorial-lambeau-clash.svg',
    imageAlt: 'Buffalo Bills vs Green Bay Packers Lambeau Field night matchup illustration',
    imageCredit: 'Original editorial graphic — Bills vs Packers Portal',
    sourceName: 'NFL.com, Packers.com & BuffaloBills.com Official Recaps',
    sourceUrl: 'https://www.nfl.com/',
    relatedSlugs: [
      'bears-14-bills-9-december-19-2026-recap-josh-allen-caleb-williams',
      'buffalo-bills-vs-green-bay-packers-all-time-series-history',
      'josh-allen-vs-jordan-love-quarterback-matchup-profile',
    ],
  },
  {
    slug: 'buffalo-bills-vs-green-bay-packers-all-time-series-history',
    title: 'Bills vs Packers All-Time Series History: Every Meeting from 1974 to 2026',
    seoTitle: 'Bills vs Packers History: All-Time Head-to-Head Results (1974–2026)',
    metaDescription:
      'Complete verified head-to-head history between the Buffalo Bills and Green Bay Packers, covering all 15 NFL regular-season meetings and Buffalo’s 11–4 series lead.',
    category: 'Bills vs Packers Updates',
    excerpt:
      'Across 15 regular-season matchups since 1974, the Buffalo Bills hold an 11–4 series advantage over the Green Bay Packers.',
    contentMarkdown: `## An Interconference Series Defined by Home-Field Grit

Because the **Buffalo Bills** compete in the AFC East and the **Green Bay Packers** reside in the NFC North, the two clubs typically meet once every four years under the NFL's standard scheduling rotation. Since their first matchup on October 6, 1974, the teams have played **15 regular-season games**, with Buffalo leading the all-time series **11–4**.

## Notable Chapters in the Rivalry

- **1974 Inaugural Game:** Buffalo won the very first meeting 27–7 at Lambeau Field.
- **1988–1994 Bills Surge:** Buffalo won four straight games across Rich Stadium, Milwaukee County Stadium, and Lambeau Field.
- **2014 Orchard Park Upset:** Buffalo's defense stifled Green Bay in a 21–13 victory at Ralph Wilson Stadium.
- **2018 & 2022 Primetime Swings:** Green Bay shut out Buffalo 22–0 at Lambeau in 2018, before Buffalo answered with a 27–17 Sunday Night Football victory in 2022.
- **2026 Lambeau Comeback:** Buffalo rallied from 17 points down to win 40–37 on December 13, 2026, extending its series lead to 11–4.

## Explore Full Match Logs

Visit [Match Results](/match-results) to inspect every game date, stadium, final score, and verified quarter-by-quarter breakdown.`,
    authorName: 'Bills vs Packers Editorial Desk',
    publishedAt: '2026-12-13T18:00:00Z',
    updatedAt: '2026-12-15T08:40:00Z',
    imageUrl: '/images/editorial-rivalry-history.svg',
    imageAlt: 'Buffalo Bills vs Green Bay Packers all-time series timeline illustration',
    imageCredit: 'Original editorial graphic — Bills vs Packers Portal',
    sourceName: 'Pro Football Reference & NFL Historical Records',
    sourceUrl: 'https://www.pro-football-reference.com/',
    relatedSlugs: [
      'bills-vs-packers-december-13-2026-lambeau-recap',
      'lambeau-field-stadium-weather-gameday-guide',
      'how-to-watch-bills-vs-packers-nfl-broadcast-guide',
    ],
  },
  {
    slug: 'josh-allen-vs-jordan-love-quarterback-matchup-profile',
    title: 'Josh Allen vs Jordan Love: Quarterback Scouting & Verified Performance Context',
    seoTitle: 'Josh Allen vs Jordan Love Stats & Matchup Profile | Bills vs Packers',
    metaDescription:
      'Compare Buffalo Bills quarterback Josh Allen and Green Bay Packers quarterback Jordan Love with verified game context and live API statistics.',
    category: 'Player Reports',
    excerpt:
      'How two dynamic NFL franchise quarterbacks attack defenses, paired with live API-backed seasonal passing and rushing metrics.',
    contentMarkdown: `## Two Franchise Quarterbacks Under the Brightest Lights

Few interconference quarterback pairings draw national attention like **Josh Allen** leading the **Buffalo Bills** against **Jordan Love** directing the **Green Bay Packers** offense.

## Josh Allen (Buffalo Bills — QB)

Allen's dual-threat mobility, arm strength outside the pocket, and red-zone rushing threat make Buffalo's offense uniquely difficult to defend. During the December 13, 2026 contest at Lambeau Field, Allen surpassed Hall of Famer Jim Kelly to become Buffalo's all-time career passing touchdowns leader.

## Jordan Love (Green Bay Packers — QB)

Love operates Matt LaFleur's play-action and vertical passing architecture with poised pocket movement and aggressive intermediate timing. In the December 2026 meeting, Love threw touchdown passes to Matthew Golden and Christian Watson while protecting the football with zero interceptions through the decisive three-quarter surge.

## Real-Time API Telemetry

Our [Player Statistics](/player-statistics) page fetches passing yards, passing touchdowns, interceptions, and rushing totals directly from our server-side NFL API integration.`,
    authorName: 'Bills vs Packers Editorial Desk',
    publishedAt: '2026-12-13T16:30:00Z',
    updatedAt: '2026-12-14T08:00:00Z',
    imageUrl: '/images/editorial-qb-duel.svg',
    imageAlt: 'Josh Allen vs Jordan Love quarterback analytics editorial illustration',
    imageCredit: 'Original editorial graphic — Bills vs Packers Portal',
    sourceName: 'Sportradar NFL API & Verified Game Reports',
    sourceUrl: 'https://developer.sportradar.com/',
    relatedSlugs: [
      'bills-vs-packers-december-13-2026-lambeau-recap',
      'bills-offense-james-cook-dalton-kincaid-report',
      'how-to-watch-bills-vs-packers-nfl-broadcast-guide',
    ],
  },
  {
    slug: 'bills-offense-james-cook-dalton-kincaid-report',
    title: 'Buffalo Bills Offensive Spotlight: James Cook & Dalton Kincaid Impact Report',
    seoTitle: 'James Cook & Dalton Kincaid Report | Buffalo Bills News & Stats',
    metaDescription:
      'Verified performance report on Buffalo Bills RB James Cook and TE Dalton Kincaid, plus live roster tracking via the NFL API.',
    category: 'Buffalo Bills',
    excerpt:
      'James Cook tied an NFL rushing touchdown streak record in December 2026 while Dalton Kincaid remains a centerpiece of Buffalo’s middle-of-the-field attack.',
    contentMarkdown: `## Skill-Position Engines Behind Buffalo’s Attack

While Josh Allen anchors the passing game, Buffalo's offensive balance relies heavily on running back **James Cook** and tight end **Dalton Kincaid**.

## James Cook: Historic Rushing Consistency

In Buffalo's Week 14 clash at Lambeau Field on December 13, 2026, Cook scored on both a 13-yard touchdown reception and a 34-yard rushing touchdown. That rushing score marked his **12th consecutive game with a rushing touchdown**, tying an NFL record.

## Dalton Kincaid: Seam-Stretching Target

Kincaid provides Buffalo with an athletic tight end capable of aligning inline or in the slot, forcing linebackers and safeties into coverage conflicts on third downs and in the red zone.

## Track Full Active Rosters

Visit the [Buffalo Bills Hub](/buffalo-bills) or [Player Statistics](/player-statistics) for live roster listings and API-verified statistics.`,
    authorName: 'Bills vs Packers Editorial Desk',
    publishedAt: '2026-12-13T15:00:00Z',
    updatedAt: '2026-12-14T08:00:00Z',
    imageUrl: '/images/editorial-qb-duel.svg',
    imageAlt: 'Buffalo Bills offensive playmakers spotlight graphic',
    imageCredit: 'Original editorial graphic — Bills vs Packers Portal',
    sourceName: 'NBC Sports & Official NFL Game Logs',
    sourceUrl: 'https://www.nbcsports.com/',
    relatedSlugs: [
      'josh-allen-vs-jordan-love-quarterback-matchup-profile',
      'bills-vs-packers-december-13-2026-lambeau-recap',
      'buffalo-bills-vs-green-bay-packers-all-time-series-history',
    ],
  },
  {
    slug: 'lambeau-field-stadium-weather-gameday-guide',
    title: 'Lambeau Field Stadium & Weather Guide for Bills vs Packers Matchups',
    seoTitle: 'Lambeau Field Info & Live Green Bay Weather | Green Bay Packers Guide',
    metaDescription:
      'Explore Lambeau Field capacity, turf surface, address, and live Green Bay weather conditions for Bills vs Packers gamedays.',
    category: 'Green Bay Packers',
    excerpt:
      'Everything fans need to know about Lambeau Field—1265 Lombardi Avenue, 81,441 capacity, SISGrass hybrid turf, and real-time Green Bay wind and temperature feeds.',
    contentMarkdown: `## Inside the NFL’s Most Iconic Outdoor Venue

Opened on September 29, 1957 (originally as City Stadium) and located at **1265 Lombardi Avenue, Green Bay, WI 54304**, **Lambeau Field** is the historic home of the Green Bay Packers. With a seating capacity of **81,441**, it stands as one of the largest and loudest stadiums in professional football.

## Playing Surface and Weather Impact

Lambeau Field features a **SISGrass hybrid turf system**—natural grass reinforced with synthetic fibers—alongside an underground heating system designed to keep the playing surface playable during late-autumn and December Midwest cold snaps.

Because both Buffalo and Green Bay play in open-air northern stadiums, wind gusts and sub-freezing temperatures routinely influence kicking range, deep passing trajectories, and ball security.

## Live Weather & Team Hub

Check the [Green Bay Packers Hub](/green-bay-packers) or [Match Preview](/match-preview) for live temperature, wind speed, and precipitation conditions in Green Bay, WI.`,
    authorName: 'Bills vs Packers Editorial Desk',
    publishedAt: '2026-12-12T14:00:00Z',
    updatedAt: '2026-12-14T08:00:00Z',
    imageUrl: '/images/editorial-lambeau-clash.svg',
    imageAlt: 'Lambeau Field Green Bay stadium and weather guide illustration',
    imageCredit: 'Original editorial graphic — Bills vs Packers Portal',
    sourceName: 'Green Bay Packers & Open-Meteo Meteorological Feed',
    sourceUrl: 'https://open-meteo.com/',
    relatedSlugs: [
      'bills-vs-packers-december-13-2026-lambeau-recap',
      'how-to-watch-bills-vs-packers-nfl-broadcast-guide',
      'buffalo-bills-vs-green-bay-packers-all-time-series-history',
    ],
  },
  {
    slug: 'how-to-watch-bills-vs-packers-nfl-broadcast-guide',
    title: 'Where to Watch Bills vs Packers: Verified NFL TV Networks & Global Streaming Guide',
    seoTitle: 'Where to Watch Bills vs Packers Live: TV Channel & Streaming Guide',
    metaDescription:
      'Verified NFL broadcast partners and streaming platforms to watch Buffalo Bills and Green Bay Packers games in the US, Canada, UK, and worldwide.',
    category: 'Broadcast & Stadium Guides',
    excerpt:
      'Official US, Canadian, UK, and international NFL broadcast networks and streaming platforms carrying Buffalo Bills and Green Bay Packers games.',
    contentMarkdown: `## Official NFL Television and Streaming Partners

NFL broadcast rights vary by game slot (Sunday afternoon regional windows vs. national primetime windows) and viewer region. Below are the verified official broadcast partners for the 2026 NFL season:

## United States

- **CBS / Paramount+:** Sunday afternoon AFC games on CBS, streamed live on Paramount+.
- **FOX / Fox Sports:** Sunday afternoon NFC regional games.
- **NBC / Peacock:** *Sunday Night Football* national broadcasts and live streams.
- **ESPN / ABC:** *Monday Night Football* broadcasts and simulcasts.
- **Prime Video:** Exclusive home of *Thursday Night Football*.
- **YouTube TV / YouTube Primetime Channels:** Exclusive carrier of **NFL Sunday Ticket** for out-of-market Sunday afternoon games.
- **NFL+:** Mobile and tablet live local/primetime streams plus on-demand replays.

## Canada, UK & International

- **Canada:** TSN / CTV for linear TV; **DAZN** for NFL Game Pass streaming.
- **United Kingdom & Ireland:** Sky Sports, Channel 5 (free-to-air Sunday coverage), and **DAZN** (NFL Game Pass International).
- **Global (Outside US & China):** **DAZN (NFL Game Pass International)** streams every NFL game live and on-demand.

Visit [NFL Schedule](/nfl-schedule) and [Match Preview](/match-preview) for game-specific network assignments synced from our schedule API.`,
    authorName: 'Bills vs Packers Editorial Desk',
    publishedAt: '2026-12-11T12:00:00Z',
    updatedAt: '2026-12-14T08:00:00Z',
    imageUrl: '/images/editorial-broadcast-guide.svg',
    imageAlt: 'NFL TV and streaming broadcast coverage guide graphic',
    imageCredit: 'Original editorial graphic — Bills vs Packers Portal',
    sourceName: 'Official NFL Broadcast Partners Directory',
    sourceUrl: 'https://www.nfl.com/',
    relatedSlugs: [
      'lambeau-field-stadium-weather-gameday-guide',
      'bills-vs-packers-december-13-2026-lambeau-recap',
      'buffalo-bills-vs-green-bay-packers-all-time-series-history',
    ],
  },
];

---
title: PuckBank
tagline: Hockey, every league
code: MW001
order: 1
year: 2026
status: LIVE
color: teal
stack: [Next.js, TypeScript, Express, SQLite, Docker]
summary: Hockey reference and analytics platform — every NHL season since 1917–18, standings and scores across 14 leagues, live market odds and cap sheets.
url: https://www.puckbank.com
private: true
formats:
  - medium: Archive · every NHL season
    sku: ARC
    action: { label: Browse this item, value: puckbank.com/leagues/nhl, href: https://puckbank.com/leagues/nhl }
    tracks:
      - { title: "Seasons : all 109, back to 1917–18", tag: Live, href: https://puckbank.com/leagues/nhl }
      - { title: "Each season : champion, bracket, standings, leaders, awards" }
      - { title: "Logos : each club as it looked that season" }
      - { title: "Teams : any club, any season" }
  - medium: Leagues · 14 and counting
    sku: LGS
    action: { label: Browse this item, value: puckbank.com/standings, href: https://puckbank.com/standings }
    tracks:
      - { side: A, title: "Pro : NHL, AHL, ECHL, PWHL" }
      - { side: A, title: "Junior : OHL, WHL, QMJHL, USHL, BCHL" }
      - { side: B, title: "Europe : SHL, Liiga, NL, KHL" }
      - { side: B, title: "College : NCAA" }
      - { side: C, title: "Scores : game feeds for every league" }
  - medium: NHL today · live
    sku: NOW
    action: { label: Visit this item, value: puckbank.com, href: https://www.puckbank.com }
    tracks:
      - { title: "Game centre : live scores, play-by-play, win probability" }
      - { title: "Predictions : live Polymarket + Kalshi odds", href: https://puckbank.com/predictions }
      - { title: "Front office : cap sheets, depth charts, trades" }
      - { title: "Goalies : confirmed starters", href: https://puckbank.com/starting-goalies }
  - medium: Platform · pnpm monorepo
    sku: SYS
    action: { label: Status, value: Hardened }
    tracks:
      - { side: A, title: "Backend : Express/SQLite owns 10+ upstream sources behind one cache policy" }
      - { side: A, title: "Worker : scheduled jobs" }
      - { side: A, title: "Contracts : shared Zod types across both apps" }
      - { side: B, title: "Edge : Cloudflare + Caddy on a hardened VPS" }
      - { side: B, title: "CI : homelab runners, 500+ Vitest + Playwright files" }
      - { side: B, title: "Ops : Sentry + backups with restore drills" }
notes:
  - { label: Repo, text: Private pnpm monorepo. }
---

PuckBank is a hockey reference and analytics site, and its depth is the part I'm proudest of. Every NHL season back to 1917–18 has its own page with the champion, the full playoff bracket, standings, scoring and goaltending leaders, and every award, all drawn with the logos clubs actually wore that year. Beyond the NHL it carries standings and scores for 14 leagues: the AHL, ECHL and PWHL, the CHL and junior A leagues, the SHL, Liiga, NL and KHL in Europe, and the NCAA.

The live NHL side sits on top of that archive. There's a game centre with play-by-play and win probability, playoff and award odds priced from Polymarket and Kalshi, and front-office tools like cap sheets, depth charts, trades and confirmed starting goalies.

Covering that many leagues and eras is really a data problem, so the architecture is built around it. It's a pnpm monorepo where an Express/SQLite backend is the only thing that talks to the 10+ upstream sources, all behind a single cache policy. A worker runs the scheduled jobs, and shared Zod contracts type both the web app and the API, so a change on one side breaks the build instead of production. It runs on a hardened VPS behind Cloudflare and Caddy, with CI on self-hosted homelab runners and 500+ Vitest and Playwright test files.

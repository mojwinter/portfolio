---
title: Sunscore
tagline: Rooftop solar
code: MW002
order: 2
year: 2026
status: LIVE
color: yellow
stack: [Next.js, TypeScript, Google Solar API, Docker, Playwright]
summary: Is rooftop solar worth it for a BC home? Built in 24 hours at StormHacks 2026.
url: https://sunscore.tech
repo: sunscore
formats:
  - medium: Web app · Next.js
    action: { label: Try this item, value: sunscore.tech, href: https://sunscore.tech }
    tracks:
      - { title: "Roof : real panel layout from Google Solar API segments", tag: Live, href: https://sunscore.tech }
      - { title: "Verdict : strong, moderate, weak or not recommended" }
      - { title: "Sizing : best long-term value, not the biggest system" }
      - { title: "Payback : BC Hydro post-net-metering model" }
      - { title: "Heatmap : yearly sunlight across the roof" }
  - medium: API + infrastructure · my part
    action: { label: Built in, value: 24 hours }
    tracks:
      - { side: A, title: "Proxies : validated Solar API routes", tag: Mine }
      - { side: A, title: "Heatmaps : server-side GeoTIFF rendering", tag: Mine }
      - { side: B, title: "Cache : TTL disk cache + rate limiting", tag: Mine }
      - { side: B, title: "Deploy : continuous deployment", tag: Mine }
notes:
  - { label: Team, text: "StormHacks 2026, team of four: Isaac Kehler, Gabe MM, Kyle Maglaya and me." }
---

Type a BC address and Sunscore tells you how many panels fit on your actual roof, what they cost after the BC Hydro rebate, and the year they pay for themselves.

The timing mattered. BC Hydro closed net metering on July 1, 2026, so power you send back to the grid now earns a flat rate instead of being banked at retail. The first few panels are worth far more than the last few, and most calculators still assume the old rules. We wrote our own BC model and wired it to Google's roof data. Under the new rules the best answer is often a smaller system than the roof can hold.

I owned the API and infrastructure layer: validated proxies in front of the Solar API, server-side GeoTIFF heatmaps, a TTL disk cache, rate limiting, and continuous deployment.

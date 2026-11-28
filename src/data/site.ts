// ─────────────────────────────────────────────────────────────
//  Edit this file to make the site yours. Everything on the
//  home page, catalogue, skill map and links page reads from here
//  (projects live in src/content/projects/*.md).
// ─────────────────────────────────────────────────────────────

export const site = {
  name: 'Mitchell Winter',
  /** Extruded block wordmark in the header (A–Z, 0–9, "-", space). */
  logo: 'MITCH',
  /** Outlined wordmark in the bottom info-bar. */
  bar: 'mw-26',
  role: 'Software developer',
  location: 'Vancouver, BC',
  timezone: 'America/Vancouver',
  email: 'mojwinter@gmail.com',
  github: 'mojwinter',
  linkedin: 'mojwinter',
  /** Pull public repos from the GitHub API at build time (or set GITHUB_USER in .env). */
  fetchGithub: true,
  blurb:
    "Computer engineer (Queen's, 2026), now doing an MSc in Applied Computing at BCIT. I build full-stack products end to end, from the data layer and infrastructure up to the interface.",
};

export type NewsItem = { text: string; color: string; href?: string };

/** Home-page "Devlog headlines" — newest first. */
export const news: NewsItem[] = [
  { text: 'Now: MSc Applied Computing at BCIT', color: 'purple', href: 'https://www.bcit.ca' },
  { text: 'Sunscore: built in 24 hours at StormHacks 2026', color: 'yellow', href: '/projects/sunscore/' },
  { text: 'PuckBank: every NHL season since 1917–18, plus 13 more leagues', color: 'teal', href: '/projects/puckbank/' },
  { text: "BASc Computer Engineering, Queen's University — 2026", color: 'olive' },
  { text: 'Moving Day: seven nights of dream puzzles about moving house', color: 'purple', href: '/projects/moving-day/' },
  { text: 'Game development intern, Jetpack Interactive', color: 'olive', href: '/projects/moving-day/' },
  { text: 'Software development intern, Powertech Labs — four summers', color: 'olive' },
  { text: 'DeeFuse v0.2.5 released', color: 'green', href: '/projects/deefuse/' },
  { text: 'study604: StormHacks 2025', color: 'olive', href: '/projects/study604/' },
  { text: "Tech director, Queen's Startup Summit", color: 'olive' },
];

export type Skill = { name: string; color: string; used: string[]; note?: string };

/** Skill map + catalogue "Stack" row. `used` = project slugs; `note` shows when a skill has no project page. */
export const skills: Skill[] = [
  // languages
  { name: 'TypeScript', color: 'teal', used: ['puckbank', 'sunscore', 'apas', 'study604'] },
  { name: 'Python', color: 'yellow', used: ['apas', 'deefuse', 'moving-day'] },
  { name: 'C++', color: 'pink', used: ['moving-day'] },
  { name: 'C', color: 'silver', used: ['moving-day'] },
  { name: 'C#', color: 'purple', used: [], note: 'Outside the featured projects' },
  { name: 'GDScript', color: 'salmon', used: ['moving-day'] },
  { name: 'SQL', color: 'khaki', used: ['puckbank'] },
  { name: 'Verilog', color: 'red', used: ['risc-cpu'] },
  // frameworks
  { name: 'React', color: 'sky', used: ['puckbank', 'apas', 'study604'] },
  { name: 'Next.js', color: 'white', used: ['puckbank', 'sunscore'] },
  { name: 'Express', color: 'moss', used: ['puckbank'] },
  { name: 'Tailwind CSS', color: 'teal', used: ['study604', 'sunscore'] },
  { name: 'Zod', color: 'blue', used: ['puckbank'] },
  { name: 'Godot', color: 'salmon', used: ['moving-day'] },
  { name: 'YOLO', color: 'lime', used: ['apas'] },
  { name: 'OpenCV', color: 'green', used: ['apas'] },
  { name: 'Three.js', color: 'white', used: [], note: "Queen's Startup Summit website" },
  { name: 'Capacitor', color: 'sky', used: ['puckbank'] },
  // infrastructure
  { name: 'Docker', color: 'blue', used: ['puckbank', 'sunscore'] },
  { name: 'Linux', color: 'yellow', used: ['puckbank', 'apas'] },
  { name: 'GitHub Actions', color: 'silver', used: ['puckbank', 'sunscore', 'deefuse'] },
  { name: 'Cloudflare', color: 'orange', used: ['puckbank'] },
  { name: 'Caddy', color: 'green', used: ['puckbank'] },
  { name: 'SQLite', color: 'sky', used: ['puckbank'] },
  { name: 'PostgreSQL', color: 'blue', used: ['study604'], note: 'via Supabase' },
  { name: 'Unraid', color: 'orange', used: ['puckbank'], note: 'Homelab CI runners' },
  { name: 'Vitest', color: 'lime', used: ['puckbank'] },
  { name: 'Playwright', color: 'green', used: ['puckbank', 'sunscore'] },
  { name: 'Sentry', color: 'purple', used: ['puckbank'] },
  // hardware + APIs
  { name: 'Raspberry Pi', color: 'red', used: ['apas'] },
  { name: 'FPGA', color: 'pink', used: ['risc-cpu'] },
  { name: 'Google Solar API', color: 'yellow', used: ['sunscore'] },
  { name: 'Supabase', color: 'green', used: ['study604'] },
  { name: 'Astro', color: 'orange', used: [], note: 'This site' },
];

export type LinkItem = { label: string; text: string; href?: string };
export type LinkGroup = { title: string; color: string; items: LinkItem[] };

export const links: LinkGroup[] = [
  {
    title: 'Contact',
    color: 'sage',
    items: [
      { label: 'GitHub', text: `github.com/${site.github}`, href: `https://github.com/${site.github}` },
      { label: 'LinkedIn', text: `linkedin.com/in/${site.linkedin}`, href: `https://www.linkedin.com/in/${site.linkedin}/` },
      { label: 'E-mail', text: site.email, href: `mailto:${site.email}` },
    ],
  },
  {
    title: 'Live',
    color: 'silver',
    items: [
      { label: 'PuckBank.com', text: 'NHL analytics platform.', href: 'https://www.puckbank.com' },
      { label: 'Sunscore.tech', text: 'Rooftop solar payback for BC homes.', href: 'https://sunscore.tech' },
      { label: 'study604.ca', text: 'Study-spot finder for Vancouver.', href: 'https://study604.ca' },
    ],
  },
  {
    title: 'Work + study',
    color: 'khaki',
    items: [
      { label: 'BCIT', text: 'MSc Applied Computing, Sep 2026 – May 2028. Research: communicating predictive uncertainty to non-experts.', href: 'https://www.bcit.ca' },
      { label: "Queen's University", text: 'BASc Computer Engineering + Certificate in Business (Smith), 2021 – 2026.', href: 'https://www.queensu.ca' },
      { label: 'Jetpack Interactive', text: 'Game development intern, Jan – Apr 2026. Godot 4, C++/GDExtension, Python tooling.' },
      { label: 'Powertech Labs', text: 'Software development intern, four summers 2022 – 2025. Documentation infrastructure, release tracking, Power Automate.' },
      { label: "Queen's Startup Summit", text: 'Tech director, 2022 – 2026. Led a team of four; built the website in React, Tailwind and Three.js.' },
    ],
  },
];

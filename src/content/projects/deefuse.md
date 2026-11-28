---
title: DeeFuse
tagline: Music library upgrader
code: MW007
order: 7
year: 2025
status: RELEASED
color: pink
stack: [Python, Deezer API, deemix, PyInstaller, GitHub Actions]
summary: A desktop app that upgrades a local music library by matching files against Deezer and fetching higher-quality versions.
repo: DeeFuse
formats:
  - medium: Desktop app · Python
    action: { label: Latest release, value: v0.2.5, href: https://github.com/mojwinter/DeeFuse/releases }
    tracks:
      - { title: "Scan : .flac, .mp3 + .m4a libraries" }
      - { title: "Match : strict artist, title + duration" }
      - { title: "Fallback : manual search + relaxed matching" }
      - { title: "Logs : matched + skipped tracks as CSV" }
      - { title: "Build : one-file executable via PyInstaller", tag: CI }
notes:
  - { label: License, text: MIT. }
---

DeeFuse scans a music folder, matches each track against the Deezer API, and downloads the highest-quality version through the deemix CLI, improving bitrate, metadata and organization along the way.

Matching is strict by default (artist, title and duration must agree), so it can run unattended. Anything it can't match lands in a skipped-tracks table for manual search. It ships as a one-file executable built in CI.

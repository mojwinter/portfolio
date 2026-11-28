---
title: APAS
tagline: Smart parking
code: MW004
order: 4
year: 2025
status: CAPSTONE
color: blue
stack: [Python, YOLOv10, Raspberry Pi, React, TypeScript, WebSockets]
summary: Automated Parking Availability System — real-time occupancy detection on a Raspberry Pi, a driver PWA and a live admin dashboard.
repo: APAS
formats:
  - medium: Edge detection · Raspberry Pi
    action: { label: Source, value: github / APAS, href: https://github.com/mojwinter/APAS }
    tracks:
      - { title: "Model : self-trained YOLOv10" }
      - { title: "Camera : Pi Camera Module 3, wide angle" }
      - { title: "Broadcast : live occupancy over WebSockets", tag: Live }
  - medium: Apps · React + TypeScript
    action: { label: Role, value: Most of the functional code }
    tracks:
      - { side: A, title: "Driver PWA : find, book + manage sessions" }
      - { side: B, title: "Admin : live monitoring + enforcement" }
      - { side: B, title: "Analytics : revenue, occupancy, session trends" }
notes:
  - { label: Context, text: "Queen's Computer Engineering capstone, team project." }
---

APAS is an end-to-end smart parking system. A Raspberry Pi runs a self-trained YOLOv10 model over a wide-angle camera feed and broadcasts live occupancy over WebSockets to two front ends.

Drivers get a React/TypeScript PWA to find a lot, book a spot and manage their session. Operators get a WebSocket-driven admin dashboard for live monitoring, enforcement and revenue and occupancy trends.

The edge device was the hard constraint. The Pi was designed for two cameras, but one camera's inference load was already heavy, so the final build ran on one.

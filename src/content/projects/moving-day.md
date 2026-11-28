---
title: Moving Day
tagline: Godot puzzle game
code: MW003
order: 3
year: 2026
status: PROTOTYPE
color: salmon
stack: [Godot 4, GDScript, C++, Python]
summary: A 2D narrative puzzle game about a child moving house, told across seven nights of dream puzzles. Built during my game development internship at Jetpack Interactive.
repo: moving-day-game
formats:
  - medium: The game · 2D narrative puzzle
    sku: GAME
    action: { label: Source, value: github / moving-day-game, href: https://github.com/mojwinter/moving-day-game }
    tracks:
      - { title: "Mornings : the bedroom empties a little each day" }
      - { title: "Night 1 : flashlight maze under fog of war" }
      - { title: "Night 2 : train set, every track piece placed" }
      - { title: "Night 3 : console circuit board — rotate, solder, calibrate" }
      - { title: "Night 4 : glow-in-the-dark star constellations" }
  - medium: Under the hood · Godot 4
    sku: DEV
    action: { label: Studio, value: Jetpack Interactive }
    tracks:
      - { side: A, title: "Puzzles : modular, procedurally generated types" }
      - { side: A, title: "Generators : Simon Tatham's puzzles via a C++ extension" }
      - { side: B, title: "Pipeline : Tiled-to-Godot asset tools in Python" }
notes:
  - { label: Role, text: "Game development intern, Jetpack Interactive, Jan–Apr 2026." }
---

A child processes the anxiety of moving house over seven nights. Each morning you're back in the bedroom, which is a little emptier than the day before, with a new cardboard box by the door labelled with whatever got packed. Clicking that day's object, a flashlight, a train set, a handheld console, sends you into the night's dream.

Every night is its own logic puzzle, and solving it "packs away" the memory: a maze where you can only see the squares around you, a train track that has to use every piece, a circuit board you rotate, solder and then calibrate by feel, a ceiling of star stickers to join into constellations.

The puzzles are modular and procedurally generated, so the layouts change from one playthrough to the next. Some of them are built on Simon Tatham's puzzle generators, which I brought into Godot with a small C++ extension, and I wrote Python tools to move level art from Tiled into Godot scenes.

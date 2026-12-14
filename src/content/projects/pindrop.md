---
title: "Pindrop"
description: "A live multiplayer map game. A place or a moment in history appears, everyone drops a pin on a 3D globe at the same time, and the closest pin scores most. Post a room link in a Telegram group and everyone who taps it is in."
techStack: ["Node.js", "WebSockets", "D3", "JavaScript"]
year: "2026"
---

"Where did Napoleon die in exile?" Everyone drops a pin at once, the reveal zooms to the answer and draws a line from every pin to it.

## How it plays

- **Every kilometre counts.** A pin on the spot scores 1,000, and points fall off with distance, more gently on harder rounds, so a near miss on a remote island still pays. The closest pin earns an extra 100.
- **Double and hints.** Once per game you can double a round, and lose 200 if you miss by more than 1,000 km. Three hints draw shrinking circles the answer is inside.
- **Levels.** Warm-up (the Eiffel Tower), Tricky (Timbuktu, the Battle of Waterloo) and Expert (Saint Helena, Point Nemo), mixed so a game is fun without being a geography expert.

## Modes

- **With friends:** a room link to share, 30-second rounds that end early once everyone has locked in.
- **Daily:** five places, the same for everyone that day, a shareable result grid, a day streak and a leaderboard scored on the server.
- **Practice and Endless:** solo games, Endless with three lives that slowly gets harder.

## Under the hood

A small Node server with WebSockets for the live rooms, and a globe drawn from world-atlas data with D3: drag to spin, pinch to zoom, and state and province borders appear as you zoom in.

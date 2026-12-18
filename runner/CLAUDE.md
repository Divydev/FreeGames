# Dash Trail (runner prototype)

Original 3-lane endless runner on the shared core (`../core`), 3D with Three.js (`lib/three.min.js`, r159, same file as Tower Tussle). Brainstorm prototype, branch `brainstorm/new-games`.

- **Worlds, not just colours** (Divy's feedback, 2026-12-18): each world has its own ground texture, side scenery, obstacle models and collectibles. Jungle Ruins (trees, ruins, logs, vine arches, stone pillars, leaf gems), Coral Reef (coral, kelp, clams, jelly arches, rocks, pearls), Star Track (asteroids, rings, laser fences, light gates, crates, star bits, starfield), Candy Lane (lollipops, gumdrops, chocolate bars, cane arches, sweets). In Endless and Daily the world follows the theme (forest, reef, space, candy).
- **Quest:** 12 levels (3 per world), played strictly in order; no level select. Goal per level: run N metres or collect N gems. Stars: 3 = no heart lost, 2 = one lost, 1 = finished. Progress in `runner-quest`. Play again after a win starts the next level.
- **Endless** (speed ramps up to 32) and **Daily run** (course seeded by the date).
- **Difficulty** (core picker, `levelLabel:'Difficulty'`): hearts 4/3/2 and speed ramp.
- Obstacles: low (jump), high (slide), block (switch lane); every row leaves one lane free. Power-ups: magnet (8 s), shield (one free hit).
- Controls: swipe (left/right/up/down), arrows or WASD, Space jumps, P pauses; auto-pause when the page is hidden.
- Test hook: `window.__test` (`go`, `act`, `finish`, `crash`, `run`).

Ideas: turns and junctions, characters to unlock with gems, a boss chase per world, world-specific music.

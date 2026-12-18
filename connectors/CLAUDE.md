# Connectors (brainstorm prototype)

Two connect puzzles in one game, built on `core/` (id `connectors`, `scoreLow:true`, score = seconds).

## Modes
- **Colour links**: pairs of coloured dots; drag a line from a dot to its twin. Lines can't cross; drawing over a line cuts it (and it comes back if you pull your line away again during the same drag). Solved = every pair linked and every square filled.
- **Pipes**: tap a tile to turn it 90°. Water flows from the tank in the middle; solved = every tile has water and there are no open ends (red drops show leaks).
- **Daily**: Colour links 7×7, then Pipes 7×7, both seeded from today's date (`YYYY-MM-DD-links` / `-pipes`, mulberry32). Best daily time is saved in `connectors-daily`.
- Board size 5×5 / 7×7 / 9×9: a game setting (`size`), also shown as a picker on the menu (injected under the logo, because the core level picker only exists for computer modes). In `start(g)` the game sets `g.level = '5x5'` etc. so the core records stats per size ("Colour links (9x9)").
- Undo, Restart, Hint (hidden when Show hints is off). Links hint = one full correct line; Pipes hint = one correct tile, preferring a tile next to the water.

## Generators
- Links: serpentine Hamiltonian path, then `N*N*40` random "backbite" moves, then cut into k pieces (5 / 8 / 11 pairs) of length >= 3 whose two ends are not side by side. Always solvable with a full board; any full solution is accepted (no uniqueness check).
- Pipes: Prim-style random spanning tree from the centre with at most 3 arms per tile (no crosses), then each tile is turned randomly (at least half must be wrong). Any rotation set with all tiles wet and no leaks wins.
- Tested 300x per size for both (cover, adjacency, edge count, connectivity); `window.__test` exposes `genLinks`, `genPipes`, `solve()`.

## Look
SVG boards, theme variables for board, pipes (`--pipe`), water (`--accent2`). Link colours `--k0..--k11` (Okabe-Ito based, candy overrides two) plus a symbol on every dot for colour-blind players.

## Known gaps
- Links puzzles can have more than one solution and some easy short pairs; no difficulty beyond size.
- Pipes has no tile lock (long-press) and no wrap-around variant.
- Moves count: links = drags of a new colour (like strokes), pipes = taps.

## Ideas to develop further
- Unique-solution links puzzles (solver check) and a hand-tuned level pack with stars.
- Pipes variants: wrap-around edges, hex tiles, timed "water is coming" mode.
- Daily streak calendar and a share-your-time card.

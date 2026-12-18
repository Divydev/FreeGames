# Urchin Sweep (`minesweeper/`)

Brainstorm prototype (branch `brainstorm/new-games`). Classic mine-finding logic grid built on `core/` (id `minesweeper`, `scoreLow:true`, score = seconds, only wins carry a score).

## Modes
- Easy 9x9 / 10, Medium 12x16 / 30 (fits 390 px phone at 30 px cells), Hard 16x30 / 99 (turned to 16 wide x 30 tall in portrait; pans inside the board box; -/+ zoom buttons, pinch, Ctrl+wheel).
- No-guess 12x16 / 28: boards regenerated until the solver clears them from the first tap (usually 1-3 tries, under 5 ms).
- Daily 12x16 / 30: seeded by the local date (`urchin-YYYY-MM-DD`), also no-guess, starts with a fixed opened area (dashed start cell). Clock starts on the first tap. Best time per day in `minesweeper-daily`.

## Rules choices
- First tap is safe and opens an area (its 3x3 is kept mine-free).
- Flag: long-press (setting), right-click, or the flag-mode button (then long-press does the opposite action). Keyboard: arrows, Enter/Space, F, H.
- Chording: tap a number whose flags match to open the rest (setting); wrong count shakes the cells.
- Loss: hit cell turns red, critters pop in by distance, wrong flags get a cross.
- Critter names follow the theme: urchins / space mites / hedgehogs / sour drops (one spiky SVG, colour `--mine` per theme).

## Solver (`deduce`)
Single-constraint rule (need 0 / need all), subset rule between overlapping constraints, global mine count. Used for no-guess generation and the Hint button (shows a surely safe cell or says a guess is needed). About 55% of random Medium boards pass it.

## Known gaps
- Solver has no full tank/backtracking pass, so a few logically solvable boards are rejected (fine for generation; hint may say "guess" too early in rare spots).
- Daily is local only (no shared leaderboard). Zoom does not keep the pinch point centred.

## Ideas
- Daily streak + share string (emoji grid of time), weekly "marathon" boards.
- Adventure: hand-made shaped boards (reef, rocket, tree) and boards with special cells (double critters, fog).
- Hint economy / no-flag challenge, speed-run ghosts.

Test hook: `window.__test` (`tap`, `flag`, `winNow`, `loseNow`, `deduce`, `solvable`, `generate`).

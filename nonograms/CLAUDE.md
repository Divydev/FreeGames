# Nonograms ("Pixel Peek") - brainstorm prototype

Picture logic puzzles on the FreeGames core (`../core/core.js`). One file: `index.html`. Storage id `nonograms`.

## Modes (solo, outcome `done`, score = seconds, `scoreLow:true`)
- **Picture book**: 20 original pictures (6 at 5x5, 8 at 10x10, 6 at 15x15), thumbnail grid per size; solved ones show in colour with best time (`FG.store` key `solved`).
- **Random**: Easy 5x5 / Medium 10x10 / Hard 15x15 chooser in the stage (last pick remembered, `rndSize`). Mirror-symmetric blob, colour gradient, silly name ("Sunny Moth").
- **Daily**: 10x10 generated from a date-seeded RNG (mulberry32 of `nonograms-YYYY-MM-DD`); same for everyone. Times kept in `daily`.
- Out of hearts = outcome `loss`.

## Play
Fill / Mark tools, drag paints a straight line (first move picks the axis), the first cell decides fill vs erase, right-click marks, Undo (mistake cells stay). Settings: **Check mistakes** (on: wrong cell is corrected, shakes, costs one of 3 hearts) and **Auto-cross done lines**. Clues dim when their line matches. Zoom button (10x10 and 15x15): cells grow, the board scrolls inside its box, clue strips are sticky (drag them to scroll). Keyboard: arrows, Space/Enter, F, X, Shift+arrows, Z.
Solve: cells turn into the picture colours in a diagonal wave, name appears, popup shows the picture.

## Solver
`lineSolve` (DP over block placements: a cell is fixed if every arrangement agrees) + `gridSolve` (repeat rows/cols until stable). Fully solved = unique. Used only in tests (`__test.verifyAll()`) and by the Random/Daily generator (flips undetermined cells until unique, plus a minimum complexity check). All 20 pictures pass.

## Known gaps
- 15x15 cells are ~18px on a 390px phone without Zoom; zoomed panning is via clue strips/scrollbars only.
- Popup picture is injected into the core modal after `FG.end` (core text is escaped plain text).
- Random pictures are abstract; no hint button; no "partially satisfied" clue dimming.

## Ideas to develop further
1. Bigger hand-drawn book with chapters (sea, farm, space) and colour nonograms (coloured clues).
2. Hint button powered by the line solver ("this row has a sure cell") and a "solve log" that teaches techniques.
3. Puzzle maker: draw a picture, the solver checks it is unique, share as a code.

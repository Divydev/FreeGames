# Snake (working name: "Noodle")

Brainstorm prototype on the shared core (`../core/core.js`, `../core/core.css`). Storage id `snake` (keys `snake-stats`, `snake-settings`, `snake-maze`).
One file: `index.html` (canvas game, about 340 lines).

## Modes
- **Classic**: walls kill. **Wrap**: edges loop (dashed border). **Maze**: 5 original layouts (Corners, Rails, Pillars, Plus, Zigzag) that rotate each game; the snake starts on the clear straight lane nearest the bottom.
- **Power**: after an apple, 45% chance of one special fruit (lasts 8 s, blinks at the end): gold star +5, ice crystal = slow time 5 s, ghost = pass through yourself 5 s, purple berry = -3 length (min 3).
- **Duel** (`cpu:true`): you vs a purple computer snake on one board, 2 apples, first to crash loses (both at once = draw). Score = your length.
- Solo modes end with `outcome:'done'`, score = points (apples, gold = 5). Higher is better.

## Computer levels
- Easy: greedy toward the nearest fruit, 12% random safe turn.
- Medium: BFS shortest path to fruit; avoids cells next to your head and dead-end cells, else picks the move with the most exits.
- Hard: BFS path only if a flood fill after the move leaves room for its whole body (+3); otherwise the move with the most room.
- Self-play check (both snakes same level, medium board): survives on average about 145 / 220 / 310 steps.

## Controls
Swipe anywhere on the play area (a long drag chains turns), on-screen D-pad, arrow keys / WASD. Up to 2 turns are buffered; 180-degree turns are ignored. P or Space pauses; tap the board to resume. The game waits for the first input. Auto-pauses when the page is hidden or the Settings/Leave popup opens.

## Settings (game)
Speed (`pace`: Slow/Normal/Fast; `speed` is taken by the core's Computer speed), Board (Small 12x14 / Medium 16x19 / Large 20x24), Controls (Swipe / D-pad / Both; default Both on touch screens, Swipe on desktop). Speed and Board apply from the next game.

## Drawing notes
- Logic steps on a fixed timer; drawing interpolates every segment between its previous and current cell, so movement is smooth. Speed rises 1.2% per fruit (to 60% of the start step time).
- The body is a tapered tube (circle per joint + quad between). In Wrap the points are unwrapped and the snake is drawn 9 times shifted by one board, clipped, so it slides seamlessly across edges.
- All colours come from theme variables (player `--accent2`, computer `--p4`, apple `--bad`, walls `--line`/`--panel2`); re-read on `FG.onSettings`.
- `window.__snake()` and `window.__snakeStep(g)` exist for automated tests.

## Known gaps
- Core does not call `stop()` after a finished game (Play again / Menu), so the game tears itself down right after `FG.end`.
- No pass-and-play duel, no leaderboard, no level progression in Maze.
- Leaving during the 1.1 s crash animation discards that game's stats.

## Ideas to develop further
- Campaign: Maze levels unlock in order with a target length, stars for speed.
- Local 2-player duel on one keyboard / split-touch phone.
- Daily seed challenge (same fruit order for everyone) and skins for Noodle earned from stats.

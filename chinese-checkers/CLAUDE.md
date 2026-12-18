# Chinese Checkers (working tagline "Star Hop")

Brainstorm prototype on the shared core (`../core/core.js`). One file: `index.html`. Storage id `chinesecheckers`.

## Modes
- **Vs computer**: you (bottom corner, Coral) plus 1 to 5 computer players. Easy / Medium / Hard from the core picker.
- **Pass and play**: 2 to 6 players on one device. Result uses `outcome:'done'` with "<Colour> wins!".
- **Solo race**: one colour on an empty board; finish in the fewest moves (`scoreLow`, outcome `done`). Gives up at 999 moves.

## Rules choices
- 121-hole star in axial hex coords. Corners sorted round the board from the bottom tip; opposite corner = index + 3.
- Seats: 2 = opposite, 3 = alternate, 4 = two opposite pairs, 5 = corners 0-4 (core picker shows 5, so it is supported rather than hidden), 6 = all.
- Move = one step, or a chain of hops over any single marble (any colour, any direction). No captures. Tapping a marble shows every reachable hole (BFS); the hop path is animated and drawn as a trail (trail hidden when Show hints is off; hints also mark which marbles can move).
- Win: all target holes filled; an opponent's never-moved marble in your target counts as filled (anti-spoiling).
- Setting "Marbles": 10 classic or 6 quick (the 6 holes nearest each tip).
- Safety cap: 300 moves per player, then a draw.

## Computer
- Easy: random forward move (distance to target tip shrinks), else any move.
- Medium: greedy biggest distance gain, small tie-break for the rearmost marble.
- Hard: own move + best own follow-up (2 plies), eval = -(sum of distances) - straggler penalty + small bonus for marbles in goal. Always takes a winning move.

## Test hook
`window.__test.autoplay(level)` makes every seat a computer (used by the puppeteer test).

## Known gaps
- No keyboard play for picking marbles (Escape/back works via core).
- Hard does not model opponents' replies (fine for a race game, weak at blocking).
- No undo, no board rotation for pass and play.

## Ideas to develop further
- Hop-chain challenges: puzzle levels ("reach home in 8 moves") with stars.
- Team mode for 4/6 players (partners share a win).
- Replay of the longest hop chain of the game, plus a "longest chain" stat.

# Mancala (brainstorm prototype)

Built on `core/` (menu, settings, dashboard, result popup). Storage id `mancala`. All code in `index.html`.

## Modes
- **Vs computer**: Kalah, you are player A (bottom row / left column), you always start. Easy / Medium / Hard.
- **Pass and play**: Kalah for two; result is `done` with "Player N wins!" (or draw).
- **Oware** (badge Variant): Abapa rules vs computer, first to 25.

## Rules choices
- Kalah: 6 pits a side, sow counter-clockwise skipping the opponent's store, extra turn in own store, capture on own empty pit.
  Setting **Capture empty-opposite** (default Off = classic: capture only when the opposite pit has seeds). Setting **Seeds per pit** 3/4/5/6 (Kalah only).
  Game ends as soon as either side is empty; remaining seeds go to their owner.
- Oware/Abapa: 4 seeds, stores only hold captures, 12+ sowing skips the origin pit, capture 2s/3s backwards in the opponent row,
  grand slam is allowed but captures nothing, must feed an empty opponent (only moves that reach their row are legal).
  If the player to move has no legal move, or 100 moves pass without a capture, each side keeps its own remaining seeds.

## Board
- Indices 0-5 A pits, 6 A store, 7-12 B pits, 13 B store; opposite of i is 12-i.
- Horizontal layout (860x330 units) on wide screens; vertical (rotated, stores top/bottom) when the stage is narrow and tall.
  Everything is positioned in % so the layout flips without rebuilding; `--u` = px per unit for sizes.
- Seeds are persistent DOM pebbles (theme colours p1-p4, gold, accent2) moved with CSS transitions: the "hand" travels pit to pit.

## Computer
- Easy: random. Medium: greedy one ply (store gain + extra-turn bonus; Oware also subtracts the opponent's best reply capture).
- Hard: alpha-beta minimax on store difference, iterative deepening from 8 plies until ~80 ms per pass (usually 10-14 plies).

## Controls
Tap a highlighted pit, or keys 1-6 (current player's pits in sowing order). Hints (vs computer): ↻ = extra turn, + = capture.

## Test hook
`window.__test`: `g`, `legal()`, `play(i)`, `cpuMove(level)`, `anim=0` (skip animations), `vert`.

## Known gaps
- Human always starts; no undo; no move history.
- Pass and play: player 2's pits are not rotated toward them.
- Oware has no "seeds per pit" option (fixed 4).

## Ideas to develop further
- Tutorial / "show me" replay that slows sowing and explains captures and extra turns.
- More variants: Bao-lite, Congkak (with relay sowing), Kalah 6x6 tournament rules, who-starts toggle.
- Hard+ "coach" mode: shows the computer's evaluation for each pit; daily puzzle positions ("win in 3").

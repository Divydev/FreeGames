# Ludo (brainstorm prototype)

Classic race board game on the FreeGames core (`../core/core.js`). One file: `index.html` (SVG board, about 250 lines).

## Modes
- **Vs computer** (2-4 players): you (Coral, bottom-left) vs 1-3 computers.
- **Pass and play** (2-4 players): everyone human; result uses `outcome:'done'`, title "<Colour> wins!".
- **Quick Ludo** (vs computer, 2-4 players): 2 tokens each, first token home wins.
- 2 players sit in opposite corners; 3 players use three corners (fourth base dimmed).

## Rules chosen
- A 6 brings a token out; setting **Six to start** Off = a 1 or a 6.
- Extra roll for a 6, a capture or a token reaching home. Three 6s in a row lose the turn.
- Landing on a rival on a non-safe square sends every rival token there back to base (no blocks).
- Safe squares: the 4 start squares and 4 star squares. Exact roll needed to reach home.
- Game ends when the first player is done (no ranking of 2nd-4th).
- Only one legal move (or all movable tokens on the same square): auto-moves after ~0.45 s.

## Computer levels
- Easy: random legal move. Medium: capture > finish > leave base > land safe > random.
- Hard: scores each move (progress, finish, leave base, capture value, safe square, entering lane, rival threat before/after).

## Controls
Tap Roll or the die (Space/Enter); tap a highlighted token (keys 1-4).

## Geometry
15x15 grid, 52-square track (`TRACK`), progress per token: -1 base, 0-50 track, 51-55 home lane, 56 home. Drawn in a group rotated -90 deg so seat 0 is bottom-left. All colours are theme variables (`--p1..--p4`, `--board`, `--board2`, `--line`, `--gold`).

## Test hook
`window.__test`: `auto` (human seats play as Easy, set before starting), `dice` (queue of forced rolls), `fast(true)` (speeds animations), `state()`.

## Known gaps
- No blocks (two tokens of one colour stopping rivals), no rank order for 2nd-4th, no undo.
- Six-to-start games are long with 4 tokens; Quick Ludo is the short option.
- Pass-and-play has no "hand the phone over" screen.

## Ideas to develop further
- Online or same-Wi-Fi multiplayer, team mode (2v2 opposite corners).
- Power-up squares (shield, double move, swap) as an optional "Party" mode.
- Animated capture (token flies back to base) and a turn timer for fast games.

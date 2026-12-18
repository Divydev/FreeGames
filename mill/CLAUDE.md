# Mill (Nine Men's Morris) — brainstorm prototype

Built on the shared core (`../core/core.js`, `../core/core.css`). Storage id `mill`. One file: `index.html`.

## Modes
- **Vs computer** (`cpu`): you are Player 1 (colour `--p1`) and move first; Easy / Medium / Hard.
- **Pass and play** (`pvp`): two players on one device; result is `outcome:'done'` with "Player N wins!".

## Settings (apply to the next game)
- **Variant**: Nine Men's (9 pieces, 3 squares, 24 points), Six Men's (6 pieces, 2 squares, 16 points, no cross mills), Twelve Men's (12 pieces, diagonal lines and diagonal mills).
- **Flying**: on = a player with 3 pieces (after placing) may jump to any empty point.

## Rule choices
- Forming two mills at once still removes one piece.
- Pieces in a mill are protected unless every opponent piece is in a mill.
- Lose: pieces on board + in hand < 3, or no legal move. A full board (only possible in Twelve Men's) is a draw.
- Draw: 50 moves in total (both sides) in the moving phase without a mill, or the same position (board + turn + pieces in hand) three times. Both counters reset on a capture.

## Computer
Negamax with alpha-beta (`think()`), moves include the removal choice. Evaluation: material, closed mills, two-in-a-row with an empty third, blocked pieces, running ("double") mills, mobility.
- Easy: 30% random move, else depth 1 with large noise.
- Medium: depth 3, tiny noise.
- Hard: iterative deepening from depth 3 up to 9 with a 900 ms budget (keeps the last finished depth; reaches 5+ in the moving phase). Search is synchronous on the main thread.
Bot test: Medium beats Easy; Hard beat Medium 3 of 4 (1 draw).

## Controls
Tap a point to place; tap a piece, then a glowing point to move; tap a dashed-red piece to remove. Keyboard: focus the board, arrows move a gold cursor, Enter/Space taps.

## Test hook
`window.__test` = `{S, G, g, moves(), think(level), tap(i), play(move)}`.

## Known gaps
- Human always plays first in Vs computer (no side choice).
- No undo, no move history list.
- Hard search blocks the UI for up to ~0.9 s (a Web Worker would fix it).
- Variant/Flying changes mid-game only apply to the next game.

## Ideas to develop further
- Side picker / alternate who starts, and an undo button for Easy.
- Puzzle mode: "win in N" endgame positions (mill puzzles are a classic genre).
- Online-ish play: share a game by link (encode the position), and a Lasker variant (place or move each turn).

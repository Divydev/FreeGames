# Checkers (`checkers/`)

Brainstorm prototype on the shared core (`../core/core.js`, id `checkers`, storage keys `checkers-*`). Everything is in `index.html`.

## Modes
- **Vs computer** (`cpu`): you are the bottom side (`--p1`) and move first. Undo takes back your last move and the computer's reply.
- **Pass and play** (`pvp`): Player 1 bottom, Player 2 top; board does not flip. Undo goes back one move. Result uses `outcome:'done'` (or `draw`).
- **Puzzles** (`puzzle`): 8 "win in N" positions (N = 1-3), always Classic + must capture; the computer defends at Hard. Solved = `done`; running out of moves shows "Not quite" (not recorded). Arrows pick a puzzle; `checkers-pz` = current, `checkers-pz-solved` = solved list. Positions were found by a random-position search and checked to have exactly one winning first move and no shorter win.

## Rules (settings)
- **Rules: Classic**: men move and capture forward only; kings step one square; crowning ends a capture sequence.
- **Rules: Flying kings**: kings slide any distance and capture from afar (land on any empty square beyond); men may capture backwards; a man that passes the far row mid-capture only crowns if it ends there. Captured pieces stay on the board until the move ends (cannot be jumped twice).
- **Must capture** on/off. Off = you may decline a capture, but a started jump chain must be completed.
- No max-capture rule. Draw after 80 plies (40 moves each) without a capture or crowning; status warns from 50 plies.

## Computer
Negamax with alpha-beta and capture extension, in a Web Worker built from a Blob (falls back to main thread). Easy: depth 2, 25% random moves, big score noise. Medium: depth 4, small noise. Hard: iterative deepening, ~1.3 s budget (usually depth 8+). Evaluation: material (king 155, flying king 250), advancement, centre, edge penalty, back-row guard, endgame trade bonus and king-chase distance. Hard beat Medium with both colours in Node self-play.

## Controls
Tap/click a piece: targets pulse; faint dots show the rest of the jump path (Show hints). When paths branch, the piece moves step by step and offers the next jumps. Pieces that can capture glow. Keyboard: arrows move a cursor, Enter/Space taps, U undoes.

## Test hook
`window.__test` = `{g, E (engine), legal(), play(i), PUZZLES, think(), render()}`. The engine sits between `/*ENGINE-START*/` and `/*ENGINE-END*/` so Node scripts can load it.

## Known gaps
- No repetition draw; no move list / notation; board never flips in pass and play.
- Puzzle titles are generic; no hints or "show solution".
- Hard has no opening book or endgame tables, so it plays slow king endgames weakly.

## Ideas to develop further
- Daily puzzle + streak, and a puzzle editor/generator built from the same search.
- More rule sets: 10x10 international, Russian, Turkish (orthogonal), Pool checkers.
- Replay/analysis: move list with "best move" arrows from the engine; online play later.

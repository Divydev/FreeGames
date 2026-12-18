# Chess (`chess/`)

Brainstorm prototype built on the FreeGames core (`../core/core.js`, storage id `chess`). One file: `index.html`.

## Modes
- **Vs computer** (`cpu`): Easy / Medium / Hard. Setting "Play as": White / Black / Random. Undo takes back your move and the reply. Buttons: Undo, Hint, Resign.
- **Pass and play** (`pvp`): setting "Flip board" turns the board to the side to move. Buttons: Undo, Flip, Resign. Results use `outcome:'done'` with "White wins!" / "Black wins!".
- **Puzzles** (`puzzle`): 10 hand-made positions (6 mate-in-1, 4 mate-in-2, two with Black to move, one needs promotion). A move that does not force mate is shown, then taken back. The defender answers with the Hard engine. Progress: `chess-pz` (next puzzle), `chess-pzDone` (solved list). ◀ / ▶ skip puzzles.

## Rules
Full legal chess: castling (no castling out of / through check), en passant, promotion with a picker (Q/R/B/N), check, checkmate, stalemate, threefold repetition (en passant square only counts if a capture is really possible), 50-move rule, insufficient material (K v K, K+minor v K, bishops all on one colour).

## Engine (`ENGINE()` in index.html)
- 0x88 board, int-encoded moves, make/unmake, pseudo-legal gen + king-safety filter. Perft verified: start position 20/400/8902/197281, Kiwipete 48/2039/97862, plus two other standard test positions.
- Search: iterative deepening negamax alpha-beta, MVV-LVA + killer ordering, check extension, quiescence (captures + queen promotions). Eval: material + generated piece-square tables, king table switches for the endgame, bishop pair.
- Levels: Easy depth 1, no quiescence, big random noise. Medium depth 3 + quiescence, small noise. Hard depth 5 + quiescence, no noise. Time cap 0.6 / 1.5 / 2.5 s.
- Runs in a Web Worker built from a Blob (`ENGINE.toString()`), with a main-thread fallback if Workers fail.
- `mateIn` / `forced`: exact mate search used to check puzzle moves.

## Controls
Tap a piece, tap a dot (rings mark captures). Drag works too. Keyboard: focus the board, arrows move a gold cursor, Enter/Space selects or moves, `u` undoes.

## Art
Original inline SVG pieces (simple rounded shapes, a dot eye on the knight), fixed cream/ink fills so both sides read on every theme. Squares use theme variables (`--board`, `--board2`); Candy has its own square colours.

## Test hook
`window.__test = {E, PUZZLES, game(), move('e2e4' | 'c7c8q')}`.

## Known gaps
- No opening book, so the engine plays the same lines; no transposition table.
- Draw offers, clocks and saved games are not in yet.
- Only the moving piece animates (the castling rook jumps).

## Ideas to develop further
- More puzzles (a daily puzzle, a puzzle streak on the Dashboard), with themes like forks and pins.
- Coach mode: after each move, show "good / mistake" from a quick engine check, plus a review of the finished game.
- Chess clocks (blitz / rapid) for pass and play, and Chess960-style random starts.

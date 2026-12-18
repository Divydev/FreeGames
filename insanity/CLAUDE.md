# Insanity (brainstorm prototype)

Classic wooden peg-swap puzzle with critters, built on `core/` (id `insanity`). One file: `index.html`.

## Modes
- **Levels**: 2+2, 3+3, 4+4, 5+5, 6+6 on a log, then a 5×5 field (one team moves right/down, the other left/up, gap in the centre). Chips at the top pick any unlocked level and show best stars. Solving unlocks and queues the next level (Play again = next level). Stored in `insanity-lvl`, `insanity-open`, `insanity-stars`.
- **Classic**: one log, "Pegs per side (Classic)" setting 3/4/5 (live-switches if no move was made yet).
- **Peg solitaire** (bonus): English cross, 33 holes, centre empty. Tap a critter then a hole; jumped critter leaves. Ends when no jump is left.

## Rules and scoring choices
- Slide into the adjacent gap, or hop over exactly one critter of the other team. Forward only.
- Moves count every move made; Undo does not subtract (so on the log every solution is exactly par N×(N+2): par = no mistakes). 5×5 par = 48 (the built-in route).
- Stars: ≤ par 3, ≤ par + max(4, 2N) 2, else 1. Solitaire: 1 in centre 3, 1-2 left 2, else 1.
- Score: moves (Levels/Classic), **pegs left** for solitaire (lower is better, `scoreLow:true`).
- Stuck (no legal move) → status message and pulsing Undo; game does not end.
- Hint: depth-first search with a dead-position memory. Says "Dead end ahead: undo" when proved unsolvable. 5×5 uses a known route (middle row as a 2+2 puzzle, swap each column the first time the gap reaches it) plus a 250k-node search; if it gives up it says how many undos get back to a known route.
- Keys: arrows + Enter, U/Z/Backspace undo, H hint, R restart. `window.__test` hook for scripted tests.

## Known gaps
- Stats are per mode, so Levels mixes all sizes in one "Best" (detail line shows the level).
- 6+6 log is small on a 390 px phone (cells ~27 px). Could wrap into two rows or zoom.
- 5×5 hints can fail mid-game when the player is on an unusual (but solvable) path.

## Ideas to develop
- Timed "speed swap" and a daily random variant (two gaps, three teams, ring board).
- Show a ghost replay of the optimal solution after solving; teach the pattern (slide, hop, hop...).
- More solitaire boards (French, triangle) and custom start/end holes.

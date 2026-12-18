# Backgammon (brainstorm prototype)

Built on the shared core (`../core/core.js`, `../core/core.css`); storage id `backgammon`.

## Modes
- **Vs computer** (`cpu`): one game, you are player 1 (`--p1`) against the computer (`--p2`). Score = points won (cube x gammon).
- **Pass and play** (`pvp`): two players on one device, recorded as `done`.
- **Match to 5** (`match`, cpu): games add up until someone reaches 5 points. A popup between games shows the score; stats are recorded once, at match end. Crawford rule: no doubling in the first game after a player reaches 4.

## Rules implemented
24 points, bar, bear-off tray, opening roll (one die each, ties re-roll; the winner plays both), doubles = four moves, must use as many dice as possible and the larger die if only one can be used, hitting blots, entering from the bar first, bearing off (exact roll, or a higher roll from the highest occupied point), gammon x2, backgammon x3. Doubling cube is a setting (on by default), max 64.

## Controls
Tap a checker: glowing ghost circles show where it can go; tap one to move. A checker on the bar is selected for you. **Undo move** takes moves back until **Done**. Keys: Space/Enter = Roll or Done, U/Backspace = Undo, D = Double.

## Board drawing
One SVG drawn in landscape coordinates (616 x 476). On a portrait phone the whole board is rotated 90 degrees (texts counter-rotated), so points get about 34 px checkers instead of 24 px. Colours: triangles `--board2` / `--muted`, checkers `--p1` / `--p2`, highlights `--gold`.

## Computer
- Easy: random legal full play; doubles at random about half the time it could.
- Medium: pip count + made points - blots + hits.
- Hard: evaluates every distinct full play: pip count, blots weighted by real shot count (out of 36 rolls), home board and bar point, anchors, primes, opponent on the bar; the opponent's structure is subtracted. In self-play Hard wins ~65% vs Medium, Medium ~100% vs Easy.
- Cube: win chance = sigmoid((eval + 3) / 28), fitted on 300 self-play games. Computer doubles above 70% (Hard) / 76%, takes when its chance is at least 25% (Easy 18%).

## Test hooks
`window.__bg` (current game, rules engine, AI, weights `K`), `window.__bgAuto = true` (player 1 is also played by the computer), `window.__bgFast = true` (no delays).

## Known gaps
- No moving one checker with both dice in one tap (move twice instead).
- No drag and drop; no move animation (checkers jump).
- Computer does not play for gammons or consider cube ownership; no Jacoby rule, no beavers.
- No saved game when the app is closed mid-game.

## Ideas to develop further
1. Hint / "best move" button and a post-game blunder review using the Hard evaluator.
2. 1-ply lookahead for Hard (average over opponent replies) and a gammon-aware cube.
3. Animated checker slides and a combined two-dice move tap; resume an unfinished match.

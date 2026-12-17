# Noughtlets (folder `tic-tac-toe/`)

Player-facing name: **Noughtlets** (working name from Dec 2026, Divy picks the final one; alternatives were *Tri Critters* and *Three Up*). The folder and the `tictactoe-*` storage keys use the genre name on purpose, so a rename never breaks links or saved data.

Three-in-a-row game made for Android phones, in the same family and style as Stacklets (`../reef-drop/`). Player-facing details are in the repo `README.md`; keep that section in sync when gameplay changes.

- Live (after merge and push): https://divydev.github.io/FreeGames/tic-tac-toe/

## Files

- `index.html`: the whole game (layout, styles, rules, computer players, Web Audio sound, ambient canvas).
- `fonts/`: Fredoka (OFL, copied from `../reef-drop/fonts/`) so it works offline and in the app.

## Notes

- Modes: `classic` vs computer (`opp:'cpu'`), `classic` pass and play (`opp:'pvp'`), and `fade` with either opponent. The human is always X; the computer is O. The Fade chooser is its own menu entry (`#fadeBox`).
- Fade rules: each side keeps 3 pieces; a 4th removes that side's oldest **before** the win check (`fadePlace`). The oldest piece of the side to move gets the `sleep` face. `FADE_CAP` = 40 moves, then it's a draw (two careful players can loop forever).
- Computer players are pure functions at the top of the script (no DOM), so they can be tested in Node: `aiClassic(board, p, lvl)` and `aiFade(state, p, lvl)`.
  - Classic Hard: full negamax with a memo, random among the best moves. Verified to never lose in all 173,732 game lines (human first and second).
  - Classic Medium: takes a win, blocks a win, sometimes the best move, likes the centre, else random. Easy: random, takes a win half the time.
  - Fade: depth-limited alpha-beta with a line heuristic (`fadeEval`). Hard searches 8 plies (about 16 ms on the empty board), Medium 3 (plus 25% random), Easy is random but takes a win half the time. Fade Hard can be beaten; Classic Hard can't.
- Streaks: `rec[mode-level] = {w,l,d,cur,best}`. A win adds 1, a loss resets. Classic Hard can't be beaten, so it counts an **unbeaten run** (draws add 1); see `unbeaten()`.
- Saved data: `tictactoe-settings` (theme, sound, volume, vibration, level, who starts) and `tictactoe-record`.
- Pieces are inline SVG critters (`piece()`); face states are CSS classes: `happy` (winning line), `sad` (lost), `meh` (draw), `sleep` (fades next). Eyes blink with a random delay.
- Themes (`THEMES`): Reef, Space, Candy (light). Each sets CSS variables, piece colours (`x`, `o`) and an ambient canvas effect (`bubbles`, `stars`, `sprinkles`). Reduced motion turns off animation and the ambient loop.
- Leaderboards: `LB` holds Play Games leaderboard IDs for `cpu-medium`, `cpu-hard`, `fade-medium`, `fade-hard` (all empty for now, so no button shows). The current streak is sent on each win (`lbSend`).
- Also ships as an Android app from `../tic-tac-toe-android/`: after changing the game, run `npm run sync` there. Native hooks use `NAT` (empty on the web): Back closes Settings → returns to the menu → closes the Fade chooser → minimizes the app; vibration goes through `@capacitor/haptics` (pulses stretched to 25–300 ms, same as Stacklets).
- Tests used while building (not in the repo): a Node script that runs the AI functions exhaustively, and a headless-Chrome script that plays each mode to a win, loss and draw at phone and desktop size.

# Roll 'Em (brainstorm prototype)

A small family of dice games built on the FreeGames core (`../core/core.js`). Storage id: `rollem`. One file: `index.html`.

## Modes
- **Push your luck** (vs computer, 2-4 players: you + 1-3 bots named Pip, Cubey, Lucky): roll one die as often as you like; each roll adds to the turn total; a 1 wipes it; Hold banks it. First to the target wins (setting: 50 or 100, default 100).
- **Luck: pass and play** (2-4 players): same game on one device; result is `done` with "Player N wins!".
- **Five dice** (solo): five dice, up to 3 rolls a turn, tap dice to keep (lifted, "KEEP" label), then score one of 13 boxes. 13 turns. Score is the total; best shows on the Dashboard.
- **Five dice duel** (vs computer "Pip"): same card, turn about, You and Pip columns side by side.

## Scorecard (original box names)
Ones..Sixes (sum of that face), Bonus +35 if the top six reach 63, Trio (3 alike, sum all), Quad (4 alike, sum all), Full nest (3+2, 25), Short run (4 in a row, 30), Long run (5 in a row, 40), Five alike (50), Any (sum). No extra bonus for a second Five alike, no joker rule. Suggested scores show in your column; with Show hints on, the highest one is highlighted and each box shows a short hint.

## Computer
- Push: Easy holds at 10 (sometimes earlier), Medium holds at 20, Hard uses 21 + (gap to leader)/8 (clamped 14-32), and never holds while an opponent is within 15 of the target. All hold as soon as they can win. Thresholds scale with the 50 target.
- Five dice: Easy keeps its most common face and scores the highest raw box. Medium stops when it has Five alike / Long run / Full nest open, chases runs, and scores by value. Hard tries every keep set with a quick Monte Carlo (90 samples, one roll ahead) and scores by value: score minus a par per box, plus a pull toward the upper bonus.

## Controls
Tap / click; keys: Space or R roll, H or Enter hold, 1-5 keep dice. Tapping the big die also rolls.

## Test hook
`window.__test = {rig([..]) forces next rolls, g() current game, boxScore, cpuKeep, total}`.

## Known gaps
- Hard five-dice AI only looks one roll ahead (good, not optimal).
- No undo for a mis-tapped box; no pass-and-play for five dice.
- Dice face colour is `--text` (light dice) except Candy, where it uses `--panel` (white).

## Ideas to develop further
1. Five dice pass and play (2-4 cards side by side, scroll) and a daily seeded card everyone plays with the same rolls.
2. Push your luck variants: two dice (double 1 wipes the whole score), "Risky dice" with special faces, a visible "odds" meter for learning.
3. Roll history/replay and achievements (first Five alike, 300+ card, comeback win).

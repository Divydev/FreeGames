# Pick-Up Sticks (brainstorm prototype)

Built on the shared core (`../core/core.js`, id `pickupsticks`). One file: `index.html` (canvas art, no assets).

## Modes
- **Solo**: clear the pile with 3 lives; score = points; outcome `done` ("Pile cleared!" or "Out of lives").
- **Vs computer** (Easy/Medium/Hard): you and the computer take turns; a turn lasts until something moves. Most points when the pile is gone wins.
- **Pass and play**: 2 to 4 players, same turn rule; outcome `done`, title "Player N wins!".
- Setting **Sticks**: 20 / 30 / 41.

## Rules choices
- Pile: sticks dropped one by one at random angles (seeded, bell-curve scatter, short drop animation). World is 360x460 units, sticks ~200-218 long, 6.5 thick.
- Stacking: a later-dropped stick lies on top of an earlier one if their segments come closer than the thickness. A stick can be lifted only if no stick still in the pile lies on it.
- Lifting a covered stick: the stick and the ones directly on it wobble with a red outline, "It moved!" toast, turn passes (Solo: lose a life). The pile itself does not change.
- Points: Master (theme text colour with gold bands) 25, Violet 10, Coral 5, Gold 3, Teal 2. Counts per size in `COUNTS`.
- Input: tap selects the topmost stick under the finger (16 px tolerance; a direct hit on a stick wins over nearby ones), tap again or **Lift** to lift. Zoom with +/- buttons, pinch or wheel; drag to pan when zoomed. Keys: arrows cycle sticks (left to right), Enter/Space lift, +/- zoom.
- Show hints = the status line shows the selected stick's points.

## Computer
- Easy: picks a free stick 35% of the time, otherwise a covered one (often the highest-value covered one).
- Medium: free stick 72% of the time, weighted by value.
- Hard: free stick 96% of the time, always the highest value free one.

## Test hook
`window.__test`: `G` (state), `free()`, `covered()`, `lift(i)`, `screenPoint(i)` (screen spot on stick i clear of other sticks).

## Known gaps
- No physics: a failed lift does not move the pile; "free" is purely geometric.
- No master-stick helper (using the 25 stick to flick others) yet.
- Pile stays the same shape when zoomed; very dense 41-stick piles are hard to read on small phones without zoom.

## Ideas to develop further
- Steadiness mini-game: drag the stick out along its length; moving too fast or crossing a neighbour makes it "move" (skill instead of pure observation).
- Master stick as a tool once owned: lets you flick one covered stick per turn.
- Small physics: a failed lift nudges the sticks above it, so the pile changes over the game.
- Daily seeded pile with a shared best score.

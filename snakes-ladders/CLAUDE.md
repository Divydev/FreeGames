# Snakes & Ladders (`snakes-ladders/`)

Brainstorm prototype on the shared core (`../core/core.js`, `../core/core.css`). Storage id: `snakesladders`.

## Modes
- **Vs computer** (`cpu`, 2-4 players): you are the Frog; the others are computer critters (Chick, Bunny, Beetle).
- **Pass and play** (`pvp`, 2-4 players): result is `done` with "<Critter> wins!".
- **Random board** (`random`, vs computer, 2-4 players): 6 ladders + 6 snakes placed at random each game.

## Rules choices
- 10x10 boustrophedon board, all tokens start off-board (drawn on square 1); a roll of N moves N squares.
- Setting **Exact finish** (on by default): on = overshooting 100 bounces back; off = any roll reaching 100 wins.
- No "six rolls again" rule, no capture/bump.
- Random board rules: no endpoint on 1 or 100, no cell used by two snakes/ladders (so no chains or loops), start and end in different rows, at most 5 rows and 3 columns apart, endpoints not next to each other (keeps the board readable).
- Score = rolls taken by the winner (lower is better, `scoreLow:true`); only recorded when you win vs computer.

## Computer levels
The computer just rolls. Easy and Medium are the same; **Hard** gives each computer critter one re-roll per game, used when its roll would land on a snake head.

## Art
All SVG, board in a 1000x1000 viewBox. Snakes are wavy quadratic paths (head -> tail); a token sliding down follows the same path with `getPointAtLength`. Ladders are two rails + rungs in `--gold`. Critter tokens are drawn by `critter(i)` in `--p1..--p4`. Snake colours: `--good` plus four fixed colours that work on all themes.

## Test hook
`window.__test`: `g` (current game), `dice` (array of forced rolls), `scale` (animation time multiplier; 0.01 = instant). Test script used: scratchpad `snakes-ladders/test.js` (not in repo).

## Known gaps
- Classic board has a couple of snakes/ladders crossing; fine for a prototype.
- Easy/Medium computer identical.
- No online play, no undo.

## Ideas to develop further
1. Board packs/themes (jungle vines, space chutes and rockets) and a board editor to draw your own snakes and ladders and share by code.
2. Power-up squares (shield against one snake, double roll, swap places) as an optional "Party" mode.
3. Quick race mode (50-square board) and a learning mode for kids that counts hops out loud.

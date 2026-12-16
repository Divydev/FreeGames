# Tower Tussle

3D arena game: run around an island grabbing bricks, carry them home to grow your keep, raid rival keeps and dodge their archers. You against 5 bots, 3-minute matches. Player-facing details are in the repo `README.md`; keep that section in sync when gameplay changes.

- Live: https://divydev.github.io/FreeGames/tower-tussle/
- Same genre as Outdo.io 3D (brick-collecting castle battler), but the name, art, characters, rules and music are our own. Don't copy names, characters or art from that game.

## Files

- `index.html`: the whole game (layout, styles, Three.js scene, rules, bots, Web Audio sound and music).
- `lib/three.min.js`: Three.js r159 (MIT, licence in `lib/three-LICENSE.txt`). r159 is the last release with a classic (non-module) build, which is needed so the game works when `index.html` is opened directly (`file://` blocks ES module imports). The leading deprecation `console.warn(...)` was replaced with `0` so the console stays clean; nothing else changed.
- `fonts/`: Fredoka (OFL), shared with Reef Drop, bundled for offline use.

## Rules (tuning constants at the top of the script)

- Modes: **Knockout** (a keep stolen down to 0 bricks is out, and so is its owner; last keep standing wins, or the tallest when time runs out) and **Tallest** (no knockouts; tallest at the bell wins). Saved choice: `save.mode`.
- Keeps start with 10 bricks; 10 bricks = 1 floor. A keep grows through five stages (`STAGES`): Tower (0 floors), Keep (3), Fort (6), Castle (10), Citadel (15). Each stage widens the base (bigger solid footprint `foot` and home pad `zone`), adds archers (`crew` 1/2/2/3/4), arrows per volley (`shots` 1/1/2/2/3), range (11 → 13) and faster arrows; Castle and Citadel shoot fire arrows that knock over everyone within `SPLASH` (1.9) of where they land. Height grows only a little per floor (`STAGE_FH`), on purpose: growth goes into width. Losing bricks drops the stage again. Thresholds were tuned so bots end most matches at Fort/Castle and the best keep sometimes reaches Citadel.
- Castle look by stage: Keep adds a stone plinth with battlements; Fort adds 4 turrets and walls; Castle adds coloured turret roofs with flags and a gate facing the island centre; Citadel turns the roofs gold and adds a gold spire. Archers stand on the main tower top.
- Carry up to 20 bricks; speed drops 1.7% per brick. Arrow hit or losing a bump = drop the whole stack. Bump rule: the player carrying **more** loses; on a tie both drop.
- Raids open after 30 s: standing on a rival's pad steals 1 brick every 0.4 s.
- Bricks rain onto the field whenever fewer than 110 are lying around.
- Coins: 120/80/60/40/30/20 by place + bricks delivered. Nothing to spend them on yet (upgrades and characters are the next step).
- Saved data: one key, `towertussle-save` (coins, wins, games, best floors, mode, music, sound, vibration, `sens`).
- Joystick sensitivity (menu and pause, 1–5, default 3): how far you drag for full speed (`SENS_R`: 92 → 36 px). The joystick ring resizes to match.
- Warriors (`makeWarrior`): steel helmet with a team-coloured plume, shoulder pads, tunic, belt, swinging arms and legs; arms go up when stunned. The brick stack rides on the backpack.

## Notes

- Bots are a simple state machine in `botThink()`: gather (nearest safe brick) → home at a random goal of 7–17 bricks; sometimes chase a heavier player nearby, or raid a keep after raids open.
- Camera follows the player from above-behind; it sits higher in portrait. The menu shows a slow orbit of the island.
- Controls: drag anywhere for a floating joystick (touch or mouse), WASD/arrows, P/Esc pause, Enter starts.
- Next planned (proposed, details not yet confirmed by the user): Armory screen with gear (boots, backpack, armor, helmet) bought with coins, one power per match (Dash, Shield, Magnet), warrior level/XP.
- Plan: Android app later in a `tower-tussle-android/` folder, the same way as Reef Drop.

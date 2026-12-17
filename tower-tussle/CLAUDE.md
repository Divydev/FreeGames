# Tower Tussle

3D arena game: run around an island grabbing bricks, carry them home to grow your keep, raid rival keeps and dodge their archers. You against 5 bots, 3-minute matches. Player-facing details are in the repo `README.md`; keep that section in sync when gameplay changes.

- Live: https://divydev.github.io/FreeGames/tower-tussle/
- Same genre as Outdo.io 3D (brick-collecting castle battler), but the name, art, characters, rules and music are our own. Don't copy names, characters or art from that game.

## Files

- `index.html`: the whole game (layout, styles, Three.js scene, rules, bots, Web Audio sound and music).
- `lib/three.min.js`: Three.js r159 (MIT, licence in `lib/three-LICENSE.txt`). r159 is the last release with a classic (non-module) build, which is needed so the game works when `index.html` is opened directly (`file://` blocks ES module imports). The leading deprecation `console.warn(...)` was replaced with `0` so the console stays clean; nothing else changed.
- `fonts/`: Fredoka (OFL), shared with Reef Drop, bundled for offline use.

## Rules (tuning constants at the top of the script)

- Modes: **Easy** (Tallest rules; bots run at ×0.8 and raid less, archers aiming at the player fire 1.6× slower and lead less, player gets +2 hearts, coins ×0.6), **Knockout** (a keep stolen down to 0 bricks is out, and so is its owner; last keep standing wins, or the tallest when time runs out) and **Tallest** (no knockouts; tallest at the bell wins). Saved choice: `save.mode`.
- Keeps start with 10 bricks; 10 bricks = 1 floor. A keep grows through five stages (`STAGES`): Tower (0 floors), Keep (4), Fort (8), Castle (13), Citadel (19). Each stage widens the base (bigger solid footprint `foot` and home pad `zone`), adds archers (`crew` 1/2/2/3/4), arrows per volley (`shots` 1/1/2/2/3), range (10 → 15) and faster arrows; Castle and Citadel shoot fire arrows that knock over everyone within `SPLASH` (1.9) of where they land. Height grows only a little per floor (`STAGE_FH`), on purpose: growth goes into width. Losing bricks drops the stage again. Thresholds were tuned (after the brick increase) so bots end most matches at Castle, some at Fort or Citadel.
- Castle look by stage: Keep adds a stone plinth with battlements; Fort adds 4 turrets and walls; Castle adds coloured turret roofs with flags and a gate facing the island centre; Citadel turns the roofs gold and adds a gold spire. Archers stand on the main tower top.
- Builder hearts (`hp`/`hpMax`): 3 + Heart gear (+2 in Easy). An arrow takes 1, a fire splash 2. At 0 the builder is **out for the match** (`builderDown`): stack spilled, no more moves, but the keep stays and keeps shooting; it still ranks by height at the bell and can still be raided out in Knockout. The player gets a "Skip to results" button (fast-forward, `G.fast`). Standing on your own pad heals 1 heart every 3.5 s. Bots go home to heal at 1 heart (or 2 near a castle) and avoid castles more when hurt. In sims 0–3 builders go out per match. Hearts show above every name label and above the player's HUD.
- Ranking: `G.outOrder` holds fallen **keeps**; places are alive keeps by bricks, then fallen keeps, latest first.
- Carry up to 20 bricks; speed drops 1% per brick. Arrow hit or losing a bump = drop the whole stack. Bump rule: the player carrying **more** loses; on a tie both drop.
- Raids open after 30 s: standing on a rival's pad steals 1 brick every 0.3 s.
- Bricks rain onto the field (one every 0.12 s) whenever fewer than 160 are lying around.
- Power bricks (`PU`, `spawnPU`, `grabPU`): glowing cubes with a ground ring, up to 6 on the field, a new one every 3–5 s (3 at the start). Gold 45% (+3 bricks, also charges the power), Speed 27% (×1.35 for 3.5 s), Bomb 12% (rivals within 3.2 m drop half their stack, short stun; Shield blocks it; toned down after play-testing), Freeze 16% (rivals within 8 m run at ×0.55 for 2.5 s). Bots go for them when close.
- Coins: 120/80/60/40/30/20 by place + bricks delivered. XP: 80/60/45/35/25/20 by place + bricks delivered. Level L needs 80 + 40·L XP to reach L+1 (`levelInfo`).
- Armory (menu → Armory; the player's warrior stands on the plaza and sways): 4 gear slots (`GEAR`), each Basic → Leather → Iron → Gold (`TIER_COST` 0/150/450/1000 coins, `TIER_LVL` needs level 1/1/3/5). Boots +0/4/8/12% speed; Backpack carries 20/23/26/30; Armor keeps 0/20/35/50% of the stack when hit or bumped; Helmet stun ×1/0.8/0.65/0.5; Heart 3/4/5/6 hearts. Gear tiers change the warrior's colours (gold and iron are shiny), Armor ≥ Leather adds a chest plate, bigger backpack per tier, Gold helmet gets a taller plume.
- Powers (`POWERS`), one chosen in the Armory: Dash (level 1, 1.4 s: ×1.9 speed, wins every bump and keeps its stack), Heal (level 1: refills hearts), Shield (level 2, 5 s: bubble blocks arrows, fire splash and bumps), Rush (level 3, 8 s: each delivered brick counts double), Magnet (level 4, 4 s: pulls bricks within 7 m), Brick Drop (level 5: +10 bricks to the keep at once, charge 25). Picking up `chg` bricks (15, or 25 for Brick Drop; `chg(p)`) charges it; use with the round button (bottom right) or Space / E / Shift. Charging pauses while a power runs; getting hit cancels Magnet.
- Bots get gear tiers around the player's average tier (so they keep pace) and a random power, used by simple rules in `botThink()`.
- Saved data: one key, `towertussle-save` (coins, wins, games, best floors, mode, music, sound, vibration, `sens`, `xp`, `gear`, `power`, `joyType`, `btnSide`, `cam`).
- Settings page (menu and pause → Settings; `SETS`, `renderSettings`): joystick sensitivity, joystick Floating/Fixed (fixed base sits in the corner opposite the power button, `fixedJoyPos`), power button Right/Left (`#hud.lefty`), camera Close/Normal/Far (×0.8/1/1.22), music, sound, vibration.
- Joystick sensitivity (1–5, default 3): how far you drag for full speed (`SENS_R`: 92 → 36 px). The joystick ring resizes to match.
- Control feel (tuned after play-testing said controls felt off): the joystick base follows the thumb when you drag past the ring, so reversing needs only a short move; 10% dead zone and near-full speed from a small drag; turns keep full speed (velocity is re-scaled in `movePlayer`); the warrior turns faster; the camera follows more tightly during play.
- Warriors (`makeWarrior`): steel helmet with a team-coloured plume, shoulder pads, tunic, belt, swinging arms and legs; arms go up when stunned. The brick stack rides on the backpack.

## Planets and Journey

- Planets (`PLANETS`, `applyPlanet(id)`): each sets the sky dome gradient (`skyM`, a small ShaderMaterial), fog, light colours, island materials (`W.*`), rim decoration group (`earthRim` / `marsRim`), the stone texture (`drawStone` redraws the shared canvas), stone colours, castle geometry swaps (`GEO_SWAP`: cone roofs → domes, block merlons → spikes), brick colours (`BRICK_COLS` changed in place) and brick shape (`rockBrickG`), builder skin and alien parts (antennae, big eyes; plume and cheeks hidden), and bot names. Saved choice: `save.planet` (menu "Planet" row, used by Quick match).
- Earth: the original look. Mars (sample planet, Dec 2026): red ground and dust sea, orange sky with two moons, red rock castles with domes and spikes, rough rock bricks, green alien builders. Twist: **dust storms** (`G.storm`) every ~26–34 s for 9 s: fog closes in, everyone runs ×0.85, archers fire 1.3× slower and lead badly.
- Journey (`LEVELS[planet]`, 6 levels each; menu → Journey): goals `floors` (reach N, wins at once), `tallest`, `steal` (N bricks, wins at once), `survive` (N floors and builder alive at the bell), `last` (Knockout rules). Each level sets rival count (`bots`; unused keeps are hidden with `k.active=false`), time and bot strength `diff` (bot speed ×0.9·diff, aggression ×diff). Losing your builder or keep fails the level at once. Stars: 1 for a win, +1 with at least half your hearts, +1 for finishing with 30% time left (floors/steal) or full hearts (others). Progress in `save.jour[planet][i]`; a level opens when the previous one has a star. Mars is open from the start for now (sample); later it should unlock after Earth.
- Rules flags set in `resetMatch(mode, lv)`: `G.ko` (keeps can be knocked out), `G.easy`, `G.botSpd`, `G.aggr`, `G.lv`. Use these, not `G.mode`, in rules code.
- Bot-as-player sims (3 runs per level): early levels and floors/steal/survive goals are winnable; tallest and knockout levels are the hardest (about 1 in 4 for a bot, since it must beat every rival).

## Notes

- Bots are a simple state machine in `botThink()`: gather (nearest safe brick) → home at a random goal of 7–17 bricks; sometimes chase a heavier player nearby, or raid a keep after raids open.
- Camera follows the player from above-behind; it sits higher in portrait. The menu shows a slow orbit of the island.
- Controls: drag anywhere for a floating joystick (touch or mouse), WASD/arrows, P/Esc pause, Enter starts.
- Online play later: each player has `ctl` = 'human' | 'bot' | 'remote'; a remote player's move comes from `p.net` ([dx,dz,mag]) so a network layer can fill it in. Keep game rules in `update()` driven only by inputs so a host can run them.
- Plan: Android app later in a `tower-tussle-android/` folder, the same way as Reef Drop.

# Stacklets Rescue (folder `gem-quest/`)

Player-facing name: **Stacklets Rescue** (chosen Dec 2026; it was the placeholder Gem Quest). The folder and `gemquest-*` storage keys keep the old name so links and saved data keep working.

Level-based falling-block puzzle game ("stage mode"), split out of Reef Drop as its own game.
Built from a copy of `../reef-drop/index.html`: the engine, themes, music, settings and phone layout are the same code. Changes to shared parts (themes, music, controls, block skins) must be made in both games until they are merged into a shared file.

- Live: https://divydev.github.io/FreeGames/gem-quest/
- Also published as a Claude artifact, slug `d9a3e946-f579-4f75-bbe1-ae535a1b22ac`: republish it from this folder after each change.
- Android app: `../gem-quest-android/` (app ID `io.github.divydev.stackletsrescue`); run `npm run sync` there after changing the game.

## Gameplay

- Start screen → **Play** → Journey map (`jMap`) → level card (`jCard`) → level (`jStart`). Win (`jWin`) when all gems are collected; fail (`jFail`) on "Out of pieces" or "Stack full".
- Worlds in `WORLDS` (`th` theme, `m` intro of the world's new mechanic shown on its first level): Coral Cove 1–10, Bat Cave 11–20 (rising rows), Frost Peak 21–30 (ice), Lava Falls 31–40 (lava bombs), Haunted Hollow 41–50 (ghost blocks, then every twist mixed). Theme setting `auto` ("Match world", the default; old saves are moved to it once via `set.v2`) uses the world's theme (`wTheme`, `autoTheme`).
- Rising rows: level field `r`; every `r` pieces `riseRow()` pushes a junk row up (fails with "Stack full" if the top row is used).
- Ice: level field `ic` = share of junk blocks frozen (cell suffix `#`, `isIce`). A full row containing ice only melts it (ice cells become plain blocks, the rest clear); powers also only melt ice. Frozen blocks get no face.
- Lava bombs: level fields `f` (count) and `ft` (fuse). Cell value is colour + `!` + pieces left (e.g. `'T!12'`, `isFuse`, `fuseN`); each placed piece lowers every timer and 0 fails the level. Clearing the row (or a power) removes the bomb.
- Ghost blocks: level field `gh`; cell suffix `~`; drawn with a fading alpha, otherwise normal blocks.
- Gem Quest-only powers: Fireball `fire`, Bonus `plus5`, Cross `cross`, Chill `chill`.
- Seeker power (`seek`, Gem Quest only): frees the 2 nearest items, or acts like a Bomb when none are left.
- Levels in `JLV`: `j` junk rows, `g` gems, `n` piece limit, `sp` speed level (fixed, no level-ups), `u` power unlocked on that level. Worlds in `WORLDS` (index ranges into `JLV`). Junk layout and gem spots are seeded per level (`rng`), so a level is the same every time; the piece order is random.
- Hidden items (code still calls them gems): odd levels (`kindOf(i)` = 'crit') are critters in bubbles to rescue, even levels ('tre') treasures to collect. Their look and name follow the current theme (`ITEM`, `itemArt`); `drawItem` adds a pulsing glow in the theme accent. When freed, `freeIt` sends them flying to the counter (`fx.fly`).
- Items live inside grid cells as a `*` suffix on the colour letter (e.g. `'T*'`), so every grid operation moves them. `isGem` tests a cell; `gotGems` counts them from row clears, power clears (`clr` in `runPower`) and Blast. Code that compares cell colours must use `cell[0]`.
- Stars: pieces used / limit ≤ 60% → 3, ≤ 80% → 2, else 1 (`jStars`). Progress in `gemquest-journey` (`{s:{levelIndex:stars}}`).
- Powers: `jPowers(i)` = landing powers unlocked up to level i; a level that introduces a power raises the power chance to 40%. Undo is a button (`#bU`, key U): 3 per level, takes back the last placed piece via the `snap`/`prevSnap` snapshots taken in `lock()`.
- New powers (also in Reef Drop's Super): Magnet (compacts 3 columns), Rainbow (fills the last gap of rows the piece touches), Lightning (zaps 8 random blocks, `fx.bolt`).
- Saved data: `gemquest-settings`, `gemquest-journey` (and an unused `gemquest-best`).

## Next ideas (agreed direction)

More worlds (one per theme), more powers unlocking in later worlds (Drill, Rainbow, Freeze, Quake, Paint, Gold, Patch, Tiny, then brand-new ones), Theme makeover and the Bat Cave theme are done (shared with Reef Drop: `FACE`, `face()`, `sweep()`, landing squash `fx.sq`).

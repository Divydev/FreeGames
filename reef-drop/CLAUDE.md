# Stacklets (folder `reef-drop/`)

Player-facing name: **Stacklets** (chosen Dec 2026; it was called Reef Drop before). The folder, code comments and `reefdrop-*` storage keys keep the old name so links and saved data keep working.

Falling-block puzzle game made for Android phones. Shapes fall into the well; fill a whole row to clear it. Player-facing details (modes, powers, controls, themes) are in the repo `README.md`; keep that section in sync when gameplay changes.

- Live: https://divydev.github.io/FreeGames/reef-drop/
- Also published as a Claude artifact, slug `d470d8f4-af4b-4a9d-93e1-2482ad888902`: republish it from `index.html` after each change.

## Files

- `index.html`: the whole game (layout, styles, game loop, input, Web Audio sound and music).
- `themes/*.svg`: background scene art for the themes (reef, space, forest, candy, arctic, volcano, haunted, cave, paper), loaded via the relative path `themes/`. Starfield has no SVG (`noArt`): its background is a shader.

## Notes

- Modes: Classic, Power, Super. Super adds landing powers (12 in all, including Magnet, Rainbow and Lightning) plus three energy buttons (keys 1, 2, 3).
- The level-based stage mode is a separate game, `../gem-quest/`, built from a copy of this file. Shared parts (themes, music, controls, skins) need the same change in both.
- `set.mode` is the saved choice, `S.mode` the running game's. The mode is **locked during a game** (playing or paused) so each score belongs to one mode: Settings greys the mode buttons out, and Settings → New game returns to the start menu to pick one (`toMenu()`).
- Row-clear points are fixed at 100 / 300 / 500 / 800 × level, plus combo bonus 50 × combo × level. Don't change these without asking.
- Saved data: `reefdrop-best` (best score) and `reefdrop-settings` (volume, vibration, ghost piece, control side).
- Two layouts: desktop (side column, unchanged) and phone (`body.phone`: slim top bar with score/level/rows + Next/Hold, Super energy row, well as big as possible). Phone is used in the Android app and on small touch screens; Settings → Controls → Layout can force Phone/Desktop. `applyLayout()` moves Next/Hold/energy/pad between their desktop and phone spots.
- Phone buttons (Settings → Controls → Buttons): Bar (slim bottom row), Thumb (one row of see-through round buttons over the well), Off (gestures only). Buttons position Top/Bottom applies to Bar and Thumb (setting `cpos`; unset = Thumb top, Bar bottom); power timers move below a top Thumb row. Buttons side is desktop only. Tapping the Hold preview holds.
- Well look (Settings → Theme → Well): Dark (per-theme `WELL` colour + glowing accent frame), Dim (scene inside the well darkened), Clear (original). Default: Dark on phone, Clear on desktop.
- Settings keys: `ctl`, `layout`, `well` (unset = default for the layout).
- The Fredoka font is bundled in `fonts/` (OFL licence in `fonts/OFL.txt`) so the game works offline and in the Android app.
- Leaderboards: `LB` holds the Play Games leaderboard IDs per mode; scores go up at game over (`lbSend`) and `#lb` opens the board. App only; see `../reef-drop-android/CLAUDE.md`.
- Also ships as an Android app from `../reef-drop-android/`: after changing the game, run `npm run sync` there. Native hooks (Back button, app pause, haptics) use `NAT`, which is empty on the web.
- Vibration in the app goes through `@capacitor/haptics`; pulses are stretched to 25–300 ms because shorter ones can't be felt on phones like the Pixel 8.
- All sound and music are synthesized; there are no audio files. Audio chain: music/sfx gains → compressor → master gain 2.1 → limiter (keeps full volume below clipping).
- Music: each theme has its own original track in `MUS`: chords one per bar, an 8-bar melody and 1-bar bass/drum step strings (16th notes, `.` rest, `-` hold, `|` bar line; bass R/5/O). Optional pad, lead octave shift (`oct`) and drum volumes (`dv`). Keep tracks roughly level (offline-rendered RMS ≈ 0.12–0.22, peak ≤ 1 at full music volume). Settings → Music picker: Match theme (`set.track` unset/'auto') or any track; tapping one previews it while Settings is open.
- Theme cleanup (Dec 2026): Sunset was removed and Neon city merged into Space (Space uses the `neon` skin and `pixel` particles). Saved `neon` / `midnight` themes become `space`; other unknown themes fall back to Reef (Match world in Gem Quest); an unknown music track becomes Match theme.
- Paper Craft (key `paper`, light scheme): `paper` skin, `marker` faces, `confetti` particles, ambient `pcloud` (clouds on strings), `bfly`, `plane`, `boat`; the well's Dark look is cardboard brown.
- Makeover (same code in Gem Quest): blocks get faces per theme (`FACE`, `face()`; Haunted's pumpkins keep their own). Faces blink, look toward the falling piece, smile normally, cheer for 1.1 s after a clear (`fx.happy`) and look worried when the stack is within 6 rows of the top. A landing piece squashes (`fx.sq`), and each cleared row gets a theme character sweeping across it (`sweep()`, `fx.sw`).
- Newer themes: Arctic (`ice` skin, snow, penguins, moving aurora), Volcano (`magma` skin with glowing cracks, embers, smoke, lava glow), Haunted (`pumpkin` skin, little ghosts on row clears, bats and floating ghosts), Bat Cave (key `cave`, the "Haunted 2" theme: `geode` skin, `bat` faces with ears and fangs, `batp` bat particles, ambient bat swarm, glowing motes and drips). A `WELL` colour may carry its own alpha (Volcano is more opaque because its scene is bright).
- Starfield (key `stars`, Dec 2026, Stacklets only so far): background is a WebGL2 fragment shader on `#sky` (bundled into the `<script id="skyfs">` tag; the editable source is `shaders/starfield.glsl`, written with the shader-art-coding skill: edit it, then run that skill's `glsl_tools.py bundle shaders/starfield.glsl` and paste the result into the tag). `iTime` is distance travelled: it speeds up with the level and jumps on each row clear (`skyKick()` from `burst()`), and `uWarp` stretches stars into streaks. Rendered at about half resolution and 30 fps; reduced motion draws one still frame. Without WebGL2 it falls back to the Space twinkle stars. Uses the `geode` skin, `visor` faces, `star` particles, a rocket row-clear sweep and its own `MUS.stars` track. Not yet in Gem Quest.

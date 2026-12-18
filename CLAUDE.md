# FreeGames

A collection of free browser games. This repo holds many games; each game is its own project in its own folder.

- GitHub: https://github.com/Divydev/FreeGames (branch `main`)
- Live site: GitHub Pages serves the repo root from `main`, so every push goes live at
  `https://divydev.github.io/FreeGames/<game-folder>/`

## Layout

```
FreeGames/
├── CLAUDE.md          # this file: rules for every game
├── README.md          # player-facing list of all games
└── <game-folder>/     # one folder per game, kebab-case (e.g. reef-drop)
    ├── index.html     # the whole game: HTML, CSS and JS in one file
    ├── CLAUDE.md      # notes for this game only (modes, themes, gotchas)
    └── <assets>/      # optional: SVG art etc., loaded by relative path
```

Hub: `index.html` at the repo root is the **FreeGames hub** (home page listing every game; assets and notes in `hub/`, see `hub/CLAUDE.md`). `hub-android/` is the one Android app holding the hub and all games (see `hub-android/CLAUDE.md`).

Current games:
- `reef-drop/`: **Stacklets**, falling-block puzzle game (see `reef-drop/CLAUDE.md`)
- `gem-quest/`: **Stacklets Rescue**, level-based gem-collecting puzzle game built from Reef Drop's engine (see `gem-quest/CLAUDE.md`)
- `tower-tussle/`: 3D brick-collecting keep battle with Three.js (see `tower-tussle/CLAUDE.md`)
- `tic-tac-toe/`: **Noughtlets** (working name), three-in-a-row game with a Fade mode (see `tic-tac-toe/CLAUDE.md`)
- `tic-tac-toe-android/`: the Noughtlets Android app wrapping `tic-tac-toe/` (see `tic-tac-toe-android/CLAUDE.md`)
- `reef-drop-android/`: the Stacklets Android app (Play Store) wrapping `reef-drop/` (see `reef-drop-android/CLAUDE.md`)
- `gem-quest-android/`: the Stacklets Rescue Android app wrapping `gem-quest/` (see `gem-quest-android/CLAUDE.md`)

Plan, open items and decisions for Stacklets / Stacklets Rescue (Play Store, leaderboards, multiplayer): `PLAN.md`. Keep it up to date when an item is done or a decision is made.

## Rules for every game

- **One self-contained `index.html` per game.** No build step, no npm, no bundler. It must work by opening the file directly in a browser and from GitHub Pages.
- **Relative paths only** for the game's own assets (`themes/reef.svg`, not `/reef-drop/themes/reef.svg`).
- **Phone first, desktop too.** Touch controls (swipe/tap plus an on-screen button pad) and keyboard controls. Use the viewport meta tag with `viewport-fit=cover`; respect safe areas.
- **No audio or image files unless needed.** Prefer synthesized sound (Web Audio) and SVG/canvas art.
- **Prefix every `localStorage` key with the game's name** (e.g. `reefdrop-best`, `reefdrop-settings`). All games share one origin on GitHub Pages, so unprefixed keys would collide.
- **Original work only.** Games may share a genre with existing games but must not copy their names, characters, art, music or levels.
- **Exception:** an `<game>-android/` app folder may use npm and Gradle (Capacitor); the game itself stays a plain `index.html` in its own folder.
- External resources: Google Fonts is fine; avoid other CDNs so games keep working offline once loaded.

## Adding a new game

1. Create `<game-folder>/index.html` (kebab-case folder name) following the rules above.
2. Add `<game-folder>/CLAUDE.md` with the game's modes, controls, scoring and any non-obvious design decisions.
3. Add the game to the **Games** section of `README.md` (what it is, controls, play link) and to the list above.
4. Add it to the hub: see "Adding a game to the hub" in `hub/CLAUDE.md`.
5. Commit and push (see below), then check the live URL.

For new games or big design changes, discuss a plan (genre, modes, look, controls) before building.

## Testing

Open the game's `index.html` in a browser. Check:
- a phone-sized viewport (touch controls, portrait layout) and a desktop window (keyboard)
- the browser console shows no errors
- settings and best scores survive a reload

## Saving and publishing

Every change is kept both locally and on GitHub:

1. Commit in this repo with a message that starts with the game's name, e.g. `Reef Drop: add Super mode`.
2. Push to `origin main`; GitHub Pages updates within a minute or two.
3. If the game is also published as a Claude artifact, republish it from the same file (artifact slugs are listed in each game's `CLAUDE.md`).

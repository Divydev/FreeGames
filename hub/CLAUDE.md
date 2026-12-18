# FreeGames hub

The game hub: `../index.html` (repo root, so it is the home page at https://divydev.github.io/FreeGames/) lists every game. This folder holds its assets.

- `icons/`: one icon per game (`<name>.png` 256 px, copied from each game's Android `assets/icon-only.png`; Tower Tussle has no app, so `tower-tussle.svg` is drawn by hand), plus the hub's own `app-192.png` / `app-512.png` (from `../hub-android/assets/icon-only.png`).
- `fonts/`: Fredoka, same file as the games.
- `manifest.webmanifest`: lets phones install the hub to the home screen.

## Adding a game to the hub

1. Add an entry to `GAMES` in `../index.html`: `id` (the game folder), `name`, `pitch` (one line), `icon`, `tags` (used for the filter chips), optional `badge` (e.g. `New`). If the game was a `SOON` placeholder, remove that entry.
2. Add its icon to `icons/`.
3. Add the "All games" snippet to the end of the game's `index.html` (copy it from any game, change the menu selector) and the `window.FG_HUB` check to its Android Back handler.
4. Add the folder to `GAMES` in `../hub-android/scripts/copy-web.mjs`, then rebuild the app.

## How games know they came from the hub

The hub sets `sessionStorage['freegames-hub']`. A game that sees it sets `window.FG_HUB = '../index.html'`, adds an "All games" button to its menu, and at its menu the Android Back button returns to the hub instead of minimizing. Opened directly (or in its own Android app) a game shows no button and behaves as before.

Saved data: `freegames-last` (the game played last, shown first with a "Last played" badge).

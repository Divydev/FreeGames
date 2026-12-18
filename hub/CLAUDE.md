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

## Hub features (2026-12-18, local first)

The hub and app are named **D-Endless Games** (folder and app id unchanged: `io.github.divydev.freegames`).

- **Favourites** (star on each card): `freegames-favs` (list of folder ids). "★ Favourites" chip shows them, prototypes included; favourites sort after "last played".
- **Like** (heart on each card): `freegames-likes`. Own like only; a shared like count needs the online service.
- **Leaderboard** dialog: "My bests" reads each game's own saved data (`bests()` in index.html: `reefdrop-best`, `gemquest-best` + `gemquest-journey`, `towertussle-save`, `tictactoe-record`, and `<id>-stats` for core games; `LOW` lists core games where lower is better). "Everyone" is a placeholder until an online service exists. A new game with its own storage format needs a case in `bests()`.
- **Feedback** dialog: pick a game (all games + prototypes + "The hub"), star rating, kind, text. Saved in `freegames-feedback`; "Send to Divy" (online only) shares or copies the unsent ones and marks them sent.
- **Online / Offline** switch: `freegames-online`. Offline adds `body.offline`, which greys out every `.online-only` element (Everyone tab, Send to Divy). Going offline in the browser switches it off too.
- Android Back closes an open dialog first.

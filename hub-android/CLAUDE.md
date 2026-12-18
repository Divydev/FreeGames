# FreeGames – Android app (the hub)

One app with every game: wraps the hub page (`../index.html`, `../hub/`) and the game folders (`../reef-drop`, `../gem-quest`, `../tower-tussle`, `../tic-tac-toe`) with Capacitor 9. Copied from `../tic-tac-toe-android/` in Dec 2026.
**The code lives in the repo's web folders**; never edit `www/` or `android/app/src/main/assets/public/` (both are copies).

- Name: **D-Endless Games**. Two build flavors (`android/app/build.gradle`), installable side by side:
  - `dev`: App ID `io.github.divydev.freegames`, label "D-Endless Dev". Debug build for Divy's phone (`npm run install:phone`).
  - `play`: App ID `io.github.divydev.dendless` (permanent once uploaded), label "D-Endless Games". Release build signed with the upload key from `android/keystore.properties` (gitignored; keystore outside the repo, password in Keychain). `npm run bundle:play` makes the AAB for Play Console; `npm run install:play` puts the release APK on the phone to check it before uploading. Bump `versionCode`/`versionName` for every upload.
  - App names live in `android/app/src/<flavor>/res/values/strings.xml`.
- `FG_BUILD` (`../hub/build.js`, rewritten by copy-web): `dev` shows the Develop/Maybe/Drop picks; `play` (set by the play scripts) shows "Preview games" instead.
- Store listing, graphics, screenshots and Play Console steps: `store/LISTING.md`. Privacy policy: `../hub/privacy.html`.
- The single-game apps (Stacklets, Stacklets Rescue, Noughtlets) stay as they are; this app sits next to them.
- No Play Games plugin: leaderboards belong to the single-game apps, so here `NAT.PlayGames` is missing and no Leaderboard button shows.
- Back: hub page minimizes the app; in a game, Back works as in the game's own app, but at the game's menu it returns to the hub (`window.FG_HUB`, see `../hub/CLAUDE.md`). Tower Tussle: Back pauses a match, other screens go to its menu, the menu goes to the hub.
- Portrait only, full screen, screen kept on (same `MainActivity` as the other apps).

## Build

Same as the other apps (Android Studio for SDK and JDK, Capacitor CLI via `npx -p node@24`).

- `npm install` once. `npm run sync` after any game or hub change (copies the hub and the folders listed in `scripts/copy-web.mjs`; add new games there).
- `npm run build:debug` / `npm run install:phone`. `npm run icons` redraws `icon-src/parts.js` (three critter blocks).

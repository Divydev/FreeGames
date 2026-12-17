# Noughtlets – Android app

Wraps the web game in `../tic-tac-toe/` as an Android app with Capacitor 9, for the Play Store. Copied from `../reef-drop-android/` (Stacklets) in Dec 2026, same setup.
**The game code lives only in `../tic-tac-toe/index.html`**; never edit `www/` or `android/app/src/main/assets/public/` (both are copies).

- App label: `Noughtlets` (working name; Divy picks the final one).
- App ID: `io.github.divydev.noughtlets`. It becomes permanent only at the first Play upload; if the name changes, change it before that in `capacitor.config.json`, `android/app/build.gradle` (namespace and applicationId), the Java package folder and `package` lines, `strings.xml` and `package.json` (`install:phone`).
- Icon: the cross and nought critters on the Reef background (`icon-src/parts.js`), a first draft.

## Build

Needs Android Studio (for the SDK and its bundled JDK). The Capacitor CLI needs Node 24+; the scripts run it through `npx -p node@24`, so the system Node can stay older.

- `npm install` once.
- `npm run sync`: copy `../tic-tac-toe` (index.html and fonts) into `www/` and into the Android project. Run after every game change.
- `npm run open`: open in Android Studio, then Run ▶ on a phone with USB debugging on.
- `npm run build:debug` / `npm run install:phone`: command-line build / install (uses Android Studio's Java and SDK by default, see `scripts/env.sh`). The debug APK lands in `android/app/build/outputs/apk/debug/app-debug.apk`.
- `npm run icons`: redraw `icon-src/parts.js` art into `assets/` and regenerate launcher icons and splash.

## Native parts

- `MainActivity.java`: full screen (bars hidden, swipe to peek), screen kept on, padding for the camera cutout.
- Manifest: portrait only.
- In the game (`NAT` in index.html): Back button closes Settings → leaves a game for the menu → closes the Fade chooser → otherwise minimizes the app; vibration goes through `@capacitor/haptics`. On the web `NAT` is empty and nothing changes. The game is turn-based, so there is no pause on app background.

## Play Games leaderboards (not set up yet)

- Native bridge: `android/app/src/main/java/io/github/divydev/noughtlets/PlayGamesPlugin.java` (same plugin as Stacklets, Play Games Services v2): `isReady`, `signIn({interactive})`, `submitScore({id,score})`, `showLeaderboard({id})`.
- Project ID: `android/app/src/main/res/values/games-ids.xml` is `0`, so the plugin does nothing until a Play Games project exists.
- Leaderboard IDs: `LB` in `../tic-tac-toe/index.html` (`cpu-medium`, `cpu-hard`, `fade-medium`, `fade-hard`, best streaks), all empty, so no Leaderboard button shows.
- To set up later: create the app in Play Console, a Play Games project, a credential for package `io.github.divydev.noughtlets` with the debug SHA-1 (same debug key as Stacklets), and the leaderboards; then fill in the Project ID and `LB`.

# Stacklets Rescue – Android app

Wraps the web game in `../gem-quest/` (Stacklets Rescue, the level game) as an Android app with Capacitor 9, for the Play Store.
**The game code lives only in `../gem-quest/index.html`**; never edit `www/` or `android/app/src/main/assets/public/` (both are copies).
Built as a copy of `../reef-drop-android/` (the Stacklets app); the native parts are the same, so fixes there usually apply here too.

- App label: `Stacklets Rescue`. App ID: `io.github.divydev.stackletsrescue` (permanent once uploaded to Play).
- Icon: its own art in `icon-src/parts.js` (smiling blocks and a fish in a bubble on a sunset-purple background), so it differs from the Stacklets icon.
- Play Games: the same bridge as Stacklets (`PlayGamesPlugin.java`), switched off until `game_services_project_id` in `res/values/games-ids.xml` is set (`0` now). The game has no leaderboard code yet; a "total stars" board is the plan. This app needs its own Play Console app and its own Play Games project (a cloud project links to only one game).

## Build

Same as `../reef-drop-android/` (Android Studio's SDK and JDK, Capacitor CLI through `npx -p node@24`):

- `npm install` once (node_modules is not in git).
- `npm run sync`: copy `../gem-quest` into `www/` and into the Android project. Run after every game change.
- `npm run build:debug` / `npm run install:phone`: command-line build / install on the USB phone.
- `npm run icons`: redraw `icon-src/parts.js` into `assets/` and regenerate launcher icons and splash.

## Native parts

- `MainActivity.java`: full screen (bars hidden, swipe to peek), screen kept on, padding for the camera cutout; registers `PlayGamesPlugin`.
- Manifest: portrait only.
- In the game (`NAT` in index.html): Back button closes Settings → pauses a running game → otherwise minimizes the app; app going to background pauses; vibration through `@capacitor/haptics`.

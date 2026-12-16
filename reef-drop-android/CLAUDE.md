# Stacklets – Android app

Wraps the web game in `../reef-drop/` as an Android app with Capacitor 9, for the Play Store.
**The game code lives only in `../reef-drop/index.html`**; never edit `www/` or `android/app/src/main/assets/public/` (both are copies).

- App label: `Stacklets` (chosen Dec 2026; the web game in `../reef-drop/` shows the same name). The older placeholder app `Quaddropstack` (`io.github.divydev.quaddropstack`) may still be on the test phone; it is not used any more.
- App ID: `io.github.divydev.stacklets`. It becomes permanent once uploaded to Play; change it before the first upload if the name changes (`capacitor.config.json`, `android/app/build.gradle` namespace/applicationId, the Java package folder, `strings.xml`).
- Plan: step 1 app on the phone (this) → step 2 Play Games sign-in + leaderboards (Classic, Power, Super, Daily) → step 3 store release (12 testers × 14 days closed test for a new personal account) → later live 1v1 (needs Firebase or similar; Play Games has no live multiplayer).

## Build

Needs Android Studio (for the SDK and its bundled JDK 21). The Capacitor CLI needs Node 24+; the scripts run it through `npx -p node@24`, so the system Node can stay older.

- `npm install` once.
- `npm run sync`: copy `../reef-drop` into `www/` and into the Android project. Run after every game change.
- `npm run open`: open in Android Studio, then Run ▶ on a phone with USB debugging on.
- `npm run build:debug` / `npm run install:phone`: command-line build / install (uses Android Studio's Java and SDK by default, see `scripts/env.sh`).
- `npm run icons`: redraw `icon-src/parts.js` art into `assets/` and regenerate launcher icons and splash.

## Native parts

- `MainActivity.java`: full screen (bars hidden, swipe to peek), screen kept on, padding for the camera cutout.
- Manifest: portrait only.
- In the game (`NAT` in index.html): Back button closes Settings → pauses a running game → otherwise minimizes the app; app going to background pauses; vibration goes through `@capacitor/haptics`. On the web `NAT` is empty and nothing changes.

# Stacklets: plan, decisions and open items

Living document for the two block-puzzle games and their road to the Play Store. Update it whenever a decision is made or an item is done.
Last updated: 16 Dec 2026.

## At a glance

| | **Stacklets** | **Stacklets Rescue** |
|---|---|---|
| What | Endless falling-block puzzle: Classic, Power, Super modes | Level game: 50 levels in 5 worlds, free trapped critters and collect treasures |
| Web folder | `reef-drop/` | `gem-quest/` |
| Android folder | `reef-drop-android/` | `gem-quest-android/` |
| App ID | `io.github.divydev.stacklets` | `io.github.divydev.stackletsrescue` |
| Web | https://divydev.github.io/FreeGames/reef-drop/ | https://divydev.github.io/FreeGames/gem-quest/ |
| Claude artifact | https://claude.ai/artifact/TEX91qk87w2ZYKZqskgmHj | https://claude.ai/artifact/Tsm19paMwSZqbyuFRRQubH |
| On the test phone | yes | yes |
| Play Console app | created | not yet |
| Leaderboards | code done, sign-in failing (see open item 1) | not started |

Folder names and saved-data keys (`reefdrop-*`, `gemquest-*`) keep the old names on purpose, so links and saves keep working.

## Open items

### For you (Divy)

1. **Fix Stacklets leaderboard sign-in.** The phone log says the Play Games setup doesn't match the test app. In Play Console:
   - Google Cloud (project **stacklets**) → Credentials → Create OAuth client ID → Android: name `Stacklets debug`, package `io.github.divydev.stacklets`, SHA-1 `AE:58:5B:A6:1E:70:26:5D:51:BD:16:4A:50:1D:4B:8B:03:FB:08:A8`.
   - Play Console → Play Games Services → Configuration → **Add credential** → Android, pick that client, anti-piracy **Off**, save.
   - Play Games Services → **Testers**: make sure the Gmail account on the phone is listed.
   - Wait 5–10 min, force-close Stacklets, tap **Leaderboard** again. Tell Claude the result.
2. **Uninstall the old Quaddropstack app** from the phone (replaced by Stacklets).
3. **Optional: Stacklets Rescue leaderboard** ("Total stars"). Repeat the Play Console setup for a second app: create app *Stacklets Rescue*, a new cloud project, a new Play Games project, credential with package `io.github.divydev.stackletsrescue` and the debug SHA-1 above, one leaderboard *Total stars*. Send Claude the Project ID and leaderboard ID.
4. **Play-test Stacklets Rescue levels 11–50** and report any that feel too hard or too easy (rising rows, ice, lava bombs, ghost blocks were only script-tested).
5. **Start finding 12 testers** (friends or family with Android phones and Google accounts). Google requires a new personal account to run a closed test with 12 testers for 14 days before publishing.
6. **Decide on a new Stacklets icon** (the current one is the original stone-stack design; Stacklets Rescue already has its own).

### For Claude

7. After item 1 works: confirm scores post and the board opens; turn anti-piracy on before release.
8. Add the "Total stars" leaderboard to Stacklets Rescue once item 3's IDs arrive.
9. Store release prep: release signing key (upload key), app bundle build, privacy policy page, store listing text and screenshots, then add the Play app-signing SHA-1 credential.
10. Multiplayer (see plan below).
11. Optional tidy-ups: move code shared by both games into one common file (today every shared change is made twice); a Paper Craft world (World 6) in Stacklets Rescue; new Stacklets icon if wanted.

## Action plan

| Step | What | Status |
|---|---|---|
| 1 | Apps on the phone (Capacitor) | ✅ both games |
| 2 | Play Games sign-in and leaderboards | 🔧 Stacklets: code and IDs done, credential fix pending. Rescue: not started |
| 3 | Store release: closed test (12 testers × 14 days), then production | ⏳ needs testers and store listing |
| 4 | Daily Challenge: same pieces for everyone each day, own leaderboard | ⏳ planned, no server needed |
| 5 | Live 1v1: cleared rows get sent to the opponent | ⏳ later, needs Firebase (can use the same `stacklets` cloud project) |

## Play Console and Play Games reference

These IDs are not secret.

- Play Games Services project (Stacklets): **557918776120**, cloud project `stacklets` (a spare `stacklets-517907` can be deleted).
- Leaderboards (Stacklets), all "Larger is better":
  - Classic Stacklets: `CgkIuNaztJ4QEAIQAQ`
  - Power Stacklets: `CgkIuNaztJ4QEAIQAg`
  - Super Stacklets: `CgkIuNaztJ4QEAIQAw`
- SHA-1 fingerprints:
  - Debug / test builds installed from the Mac: `AE:58:5B:A6:1E:70:26:5D:51:BD:16:4A:50:1D:4B:8B:03:FB:08:A8`
  - Play app signing (store builds), shown by Play Console: `CF:31:3A:76:9B:32:92:03:D2:B0:51:9F:51:C9:DD:5B:BE:F4:2D:BE`
- OAuth client (store, `CF:31`): `557918776120-v9prigifbkjbsk7ovcusghogcsstr4p0.apps.googleusercontent.com`
- Leaderboards show Today / This week / All time tabs automatically, so no separate "Daily" board is needed for best-of-day scores.
- Do **not** press "Publish" on the Play Games project until the store release; until then only testers can sign in.

## Decisions log

- **Platform:** a real Play Store app, not just a web page. Capacitor wraps the single-file web game; Play Games Services v2 for sign-in and leaderboards (Google is retiring v1 in 2026, so a small own bridge, `PlayGamesPlugin.java`, instead of outdated plugins).
- **Names (16 Dec 2026):** **Stacklets** (endless) and **Stacklets Rescue** (levels). Rejected because taken or too close: Stacklings, Block Buddies, Droplings, Thunklings, Stackimals, Bloxlings, Stackbuds, Stackaroo, Bonklings, Stackapop, Cubblings. Anything with "Tetris"/"Tetr" is ruled out (trademark).
- **Phone design:** separate phone layout (slim top bar, biggest possible well, Next/Hold in the bar), button styles Bar / Thumb / Off with Top / Bottom position, well looks Dark / Dim / Clear, stronger vibration, louder sound. Mode is locked during a game.
- **Themes:** nine in both games: Reef, Space (merged with Neon city), Forest, Candy, Arctic, Volcano, Haunted, Bat Cave, Paper Craft. Sunset removed. Each has its own block style, block faces that react, a themed row-clear character, scenery and its own music track.
- **Starfield theme (16 Dec 2026):** added to Stacklets only, as a 10th theme with a WebGL warp-speed shader background. Play-tested on the phone: good, but not very different from Space. Kept as an extra theme. **On hold:** no shader upgrades to other themes and no copy to Stacklets Rescue for now.
- **Stage mode became its own game** (Stacklets Rescue) instead of a mode inside Stacklets. Stacklets keeps the extra Super powers (Magnet, Rainbow, Lightning; 12 in all).
- **Stacklets Rescue goals:** rescue critters trapped in bubbles (odd levels) and collect themed treasures (even levels), instead of plain gems. Worlds: Coral Cove (basics), Bat Cave (rising rows), Frost Peak (ice), Lava Falls (lava bombs), Haunted Hollow (ghost blocks + every twist). Powers unlock along the way, including new Seeker, Fireball, Bonus +5, Cross and Chill; Undo from level 10. Theme follows the world by default ("Match world").
- **Multiplayer order:** Daily Challenge first (simple, no server), live 1v1 later (Firebase).

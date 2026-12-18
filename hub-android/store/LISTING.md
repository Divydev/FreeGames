# D-Endless Games: Play Store listing and setup

Everything to paste into Play Console for the first internal test. Files in this folder:
`icon-512.png`, `feature-graphic.png` (1024x500, source `feature.html`), `phone-*.png` (1080x1920).
Rebuild the screenshots after big game changes (Claude has the script).

## App

| Field | Value |
|---|---|
| App name | D-Endless Games |
| Package (permanent) | `io.github.divydev.dendless` |
| Default language | English (United States) |
| App or game | Game |
| Free or paid | Free |
| Category | Casual (Game) |
| Contact email | your developer email |
| Privacy policy | https://divydev.github.io/FreeGames/hub/privacy.html (live after main is pushed) |

## Short description (max 80)

Endless free puzzle, board and arcade games in one app. No ads, no sign-up.

## Full description

D-Endless Games puts a whole shelf of free games in one small app. No ads, no accounts, no internet needed.

FINISHED GAMES
• Stacklets: an endless falling-block puzzle with cute critter blocks and power-ups.
• Stacklets Rescue: 50 puzzle levels in five worlds. Free the trapped critters and find treasure.
• Tower Tussle: a 3D island battle. Grab bricks, build the tallest keep and raid your rivals.
• Noughtlets: three in a row with critters, plus twists like Fade, Gravity and a Journey with a boss.

PREVIEW GAMES (help decide what gets built next)
Chess, Checkers, Chinese Checkers, Mancala, Backgammon, Ludo, Snakes and Ladders, Mill, Minesweeper, Nonograms, Connectors, Insanity, Pick-Up Sticks, Roll 'Em, Snake and the Dash Trail runner. Play them and tell us what you think with Feedback.

ALSO
• Star your favourite games so they sit at the top.
• See your best scores for every game on one leaderboard.
• Send feedback on any game straight from the app.
• Play with a friend on one phone in many games.

## Content rating questionnaire (IARC)

- Category: Game. Violence: cartoon only (Tower Tussle knocks over keeps, no blood). Everything else: No.
- No user-to-user chat, no sharing of location, no purchases, no gambling (Roll 'Em is dice play with no money or prizes).
- Expected rating: Everyone / PEGI 3 or 7.

## Target audience

13 and over (picking under-13 brings Google's Families rules). Not designed for children.

## Data safety

- Does the app collect or share user data? **No.**
- Everything is stored on the device. Feedback is only sent when the player picks an app in the share sheet.
- No ads: **No** to "contains ads".

## Other declarations

Ads: No. App access: all features open without login. Government / news / health / financial: No.

## Internal testing (first release)

**Live since 2026-12-18.** Tester join link: https://play.google.com/apps/internaltest/4701517607814444806
Testers must be on the "D-Endless testers" list with the Gmail they use in the Play Store. Until Google reviews the listing (likely with the first closed test), testers see the temporary name "io.github.divydev.dendless (unreviewed)".


1. Play Console > Create app (values above).
2. Testing > Internal testing > Testers: create the list "D-Endless testers" and add Gmail addresses (up to 100).
3. Create new release > upload `app-play-release.aab` (Claude builds it with `npm run bundle:play`). Play App Signing: accept Google's default.
4. Release name: `1.0 (1)`. Notes: "First tester build: 4 games and 16 previews."
5. Save > Review > Start rollout to internal testing.
6. Copy the opt-in link from the Testers tab and send it to testers. They accept, then install from the Play Store.

Each later upload needs a higher `versionCode` (in `android/app/build.gradle`).

## Upload key

Made on 2026-12-18. Keystore: `~/claude-workspace/personal/app-dev/keys/dendless-upload.jks`, alias `upload`.
Password: macOS Keychain item "D-Endless Games upload key". Never commit it. Back the keystore up (for example to a USB stick or a password manager).
If it is lost, Play Console can reset the upload key (Setup > App signing), so it is not fatal.

- Upload key SHA-1: `29:21:55:1C:A3:8A:8F:F2:C6:88:11:CD:98:16:8F:A1:82:0A:54:35`
- Upload key SHA-256: `AA:A0:47:A0:D2:B1:DD:EA:8D:AA:58:22:C6:94:92:BB:3D:34:9C:C9:B3:21:87:81:95:88:73:DA:1D:24:E3:F2`

## Message for a new tester

Add their Gmail to the "D-Endless testers" list first, then send (replace the placeholder):

```
Hi! I made a free games app, D-Endless Games, and I'd love you to try it.

I've given access to: [their Gmail]
(Please use this Gmail in the Play Store on your Android phone.)

1. Tester guide (2 min read, with pictures):
   https://divydev.github.io/FreeGames/hub/testers.html
2. Join and install:
   https://play.google.com/apps/internaltest/4701517607814444806
   If Play says "Item not found", try again in 30 minutes.
3. Play for about 10 minutes, then tap Feedback in the app and send it to me.

Know someone who'd like to play too? Send me their Gmail and I'll add them.

Thank you!
```

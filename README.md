# FreeGames

Free browser games that run on phones and desktops. Each game is a single HTML file you can open directly in a browser.

## Games

### Reef Drop (`reef-drop/`)
A falling-block puzzle game made for Android phones. Shapes fall into the well; fill a whole row to clear it.

- **Modes:** *Classic*, or *Power*, where about 1 in 5 pieces carries a glowing power block that fires when it lands:
  - Bomb: clears a 3×3 area
  - Laser: wipes its whole row
  - Drill: clears the column below it
  - Quake: drops every block down to fill gaps
- **Scoring:** 1 / 2 / 3 / 4 rows at once = 100 / 300 / 700 / 1500 × level, plus a combo bonus (50 × combo × level) for clearing on back-to-back pieces
- **Controls:** swipe to move, tap to rotate, flick down to drop, swipe up to hold. A small button pad on the side does the same things. Keyboard: arrows move/rotate/soft-drop, Space or Enter hard-drops, C holds, P pauses, Enter also starts or resumes.
- **Themes:** six hand-drawn cartoon worlds, each with its own block style, line-clear effect and moving scenery:
  - Reef: coral pebbles, bubbles, swimming fish
  - Sunset: faceted gems, gold sparks, birds and drifting dust
  - Space: glowing crystals, stardust, a UFO and shooting stars
  - Forest: painted wood blocks, falling leaves, fireflies
  - Candy: jelly sweets, sprinkles, balloons and clouds
  - Neon city: neon tubes, pixel bursts, rain

  Scene art lives in `reef-drop/themes/*.svg`.
- **Sound:** synthesized sound effects and an original music loop for each theme (no audio files)
- **Settings:** volume, vibration, ghost piece, controls on the left or right

To play, open `reef-drop/index.html` in a browser.

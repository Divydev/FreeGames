# FreeGames

Free browser games that run on phones and desktops. Each game is a single HTML file you can open directly in a browser.

## Games

### Reef Drop (`reef-drop/`)
A falling-block puzzle game made for Android phones. Shapes fall into the well; fill a whole row to clear it.

- **Modes:** *Classic*, *Power* or *Super*. In Power mode about 1 in 5 pieces carries a glowing power block that fires when it lands:
  - Bomb: clears a 3×3 area
  - Laser: wipes its whole row
  - Drill: clears the column below it
  - Quake: drops every block down to fill gaps
- **Super mode** adds five more landing powers and three buttons you can use at any time:
  - Paint: removes every block of the colour it lands on
  - Freeze: slows the fall for 15 seconds
  - Gold: doubles all points for 20 seconds
  - Patch: fills the holes in the bottom 3 rows
  - Tiny: the next 3 pieces are single 1×1 blocks
  - Buttons (keys 1, 2, 3): **Swap** the falling piece (2 energy), **Slow-mo** for 10 seconds (3), **Blast** the bottom row (5)
  - Energy: clearing 1 / 2 / 3 / 4 rows at once gives 1 / 3 / 4 / 6 energy, up to 10
- **Scoring:** 1 / 2 / 3 / 4 rows at once = 100 / 300 / 500 / 800 × level, plus a combo bonus (50 × combo × level) for clearing on back-to-back pieces
- **Controls:** swipe to move, tap to rotate, flick down to drop, swipe up to hold. A small button pad on the side does the same things. Keyboard: arrows move/rotate/soft-drop, Space or Enter hard-drops, C holds, P pauses, Enter also starts or resumes.
- **Themes:** nine hand-drawn cartoon worlds, each with its own block style, line-clear effect and moving scenery:
  - Reef: coral pebbles, bubbles, swimming fish
  - Sunset: faceted gems, gold sparks, birds and drifting dust
  - Space: glowing crystals, stardust, a UFO and shooting stars
  - Forest: painted wood blocks, falling leaves, fireflies
  - Candy: jelly sweets, sprinkles, balloons and clouds
  - Neon city: neon tubes, pixel bursts, rain
  - Arctic: frosted ice cubes, snowflakes, penguins and northern lights
  - Volcano: molten rocks with glowing cracks, rising embers, smoke and a lava river
  - Haunted: cute carved pumpkins, little ghosts, bats and a spooky house on the hill

  Scene art lives in `reef-drop/themes/*.svg`.
- **Sound:** synthesized sound effects and an original music track for each theme (its own melody, chords and beat) (no audio files); Settings → Music lets you match the theme or pick any track
- **Settings:** volume, vibration, ghost piece, controls on the left or right

Play online: https://divydev.github.io/FreeGames/reef-drop/ (or open `reef-drop/index.html` in a browser).

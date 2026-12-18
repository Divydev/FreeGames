# FreeGames

Free browser games that run on phones and desktops. Each game is a single HTML file you can open directly in a browser.

## All games in one place

**FreeGames hub:** https://divydev.github.io/FreeGames/ lists every game with filters (Puzzle, Action, Board...), puts the one you played last first, and shows what's coming soon. Add it to your phone's home screen. Each game has an **All games** button on its menu when opened from the hub. There is also one Android app with every game (`hub-android/`).

## Brainstorm: new game prototypes (local branch `brainstorm/new-games`, not live)

Started 18 Dec 2026. Goal: build quick, playable versions of many classic games on one shared core, try them on the phone, then pick which ones to develop further. Nothing here is pushed or live yet.

### How it is set up
- **Shared core** (`core/`, API in `core/CLAUDE.md`): every prototype gets the same top bar, mode menu, Easy/Medium/Hard picker, player-count picker, Settings sheet (theme, sound, volume, vibration, computer speed, hints, plus game settings), stats **Dashboard** (played, won, win rate, streaks, time, per-mode table, recent games), result popup, "Leave this game?" guard, sounds and vibration.
- **Hub Brainstorm board** (`index.html`): lists every prototype with **Develop / Maybe / Drop** buttons and "Copy my picks".
- **Phone:** the FreeGames Android app (`hub-android/`) bundles the core and every prototype folder that exists.
- Built by 15 parallel agents (one per game) plus Dash Trail by hand; each was tested at phone and desktop size with headless Chrome (full games played to the result popup, all 4 themes, Dashboard, no console errors). Notes per game in `<folder>/CLAUDE.md`.

### The prototypes

| Game (folder) | Modes | Stand-out | Best idea to develop |
|---|---|---|---|
| Ludo (`ludo/`) | Vs computer 2-4, Pass and play 2-4, Quick Ludo | Hard computer weighs risk | 2v2 teams, Party mode with power squares |
| Snakes and Ladders (`snakes-ladders/`) | Vs computer, Pass and play, Random board | Snake slides follow the snake's curve | Board editor, power squares, kids' 50-square race |
| Chess (`chess/`) | Vs computer, Pass and play, Puzzles | Full rules, engine in a Web Worker, perft-verified, 10 checked mates | Daily puzzle streak, move coach, clocks, Chess960 |
| Checkers (`checkers/`) | Vs computer, Pass and play, Puzzles | Classic or flying kings, branching multi-jumps | Daily puzzle, more rule sets (10x10, Russian, Turkish) |
| Backgammon (`backgammon/`) | Vs computer, Pass and play, Match to 5 | Doubling cube, Crawford rule | Hints and mistake review, animations |
| Chinese Checkers (`chinese-checkers/`) | Vs computer 2-6, Pass and play, Solo race | Hop-chain trails, 6 or 10 marbles | Team mode, hop-chain puzzles |
| Mancala (`mancala/`) | Vs computer (Kalah), Pass and play, Oware | Pebble sowing animation, deep Hard search | Tutorial, coach, more variants |
| Mill (`mill/`) | Vs computer, Pass and play | Nine, Six and Twelve Men's, flying | "Win in N" puzzles, undo |
| Pick-Up Sticks (`pick-up-sticks/`) | Solo, Vs computer, Pass and play 2-4 | Real stacking, wobble on a failed lift, zoom | Drag-out steadiness test, master-stick power |
| Roll 'Em (`roll-em/`) | Push your luck (vs computer / pass and play), Five dice, Five dice duel | Two dice games in one | Daily card, odds meter |
| Insanity (`insanity/`) | Levels (2-6 pegs, 5x5 grid), Classic, Peg solitaire | Searching hint, stars | Replay that teaches the pattern |
| Connectors (`connectors/`) | Colour links, Pipes, Daily | Generated puzzles, 900+900 validated | One-solution check, level packs with stars |
| Minesweeper (`minesweeper/`) | Easy, Medium, Hard, No-guess, Daily | Boards solvable by logic | Shaped boards, daily streak |
| Nonograms (`nonograms/`) | Picture book, Random, Daily | 20 original pictures, unique solutions | Colour nonograms, solver hints, puzzle maker |
| Snake (`snake/`) | Classic, Wrap, Maze, Power, Duel vs computer | Smooth movement, buffered turns | Maze campaign, 2-player duel |
| Dash Trail (`runner/`) | Quest (12 levels in order), Endless, Daily run | 3D, four worlds with their own scenery | Junctions, unlockable characters, boss chase |

Tic-Tac-Toe was not rebuilt: Noughtlets (`tic-tac-toe/`) already covers it, and its upgrade is queued separately.

### Divy's feedback (18 Dec 2026) and what it means for the next round
1. **Themes must change the look and feel, not only colours, and match the game.** A theme should be a *world*: its own board/ground art, pieces, scenery, effects and sounds, chosen to suit the game (for example a jungle or reef world for a runner, a wooden or marble set for chess). Dash Trail is the first example (Jungle Ruins, Coral Reef, Star Track, Candy Lane). Next: give the core a "world" hook (art kit per theme) and give each chosen game 2-4 worlds that fit it.
2. **Puzzles are a quest, one level after another.** No free level select: the player gets the next level, earns stars, and unlocks the next one (Dash Trail Quest works this way). Apply to Chess and Checkers puzzles, Insanity, Connectors, Nonograms (Picture book becomes chapters), Minesweeper and Mill puzzles.
3. Picks: Divy is marking Develop / Maybe / Drop on the phone; the chosen games get the full treatment (worlds, quest, polish, review) before anything goes live.

### Core improvements suggested by the agents
- A size or difficulty picker for solo games (added: `levelLabel`), and per-mode allowed player counts (e.g. 2, 3, 4, 6).
- A "hand the phone to the next player" screen for pass and play; board turning for player 2.
- A per-game timer that leaves out time in pickers; `scoreLow` per mode; a score label for the Dashboard.
- Popups for game messages that are not game over; result popup that can show a picture.
- Pause hook (page hidden, popup open), `FG.onKey` that ignores keys while a popup is open, a shared Web Worker helper for computer thinking.
- Done already: timers always stop when a game ends, restarts or returns to the menu.

## Games

### Noughtlets (`tic-tac-toe/`)
A three-in-a-row game (the tic-tac-toe genre) made for phones. The pieces are little critters: crosses and noughts with faces that blink, cheer in a winning line and look glum when they lose.

- **Vs computer:** *Easy*, *Medium* or *Hard*. Hard plays perfectly and never loses, so its record counts your unbeaten run instead of a win streak. Settings → Who starts: take turns, always you, or always the computer.
- **Pass and play:** two players on one phone; the starting player swaps each round.
- **Fade mode** (new twist): each side keeps only 3 pieces. Placing a 4th makes your oldest one fade away; the piece that goes next looks sleepy. No winner after 40 moves is a draw. Play it against the computer or with a friend.
- **Record:** wins, losses, draws and best streak per level are saved on the device.
- **Controls:** tap a square. Keyboard: 1 to 9 place a piece (1 is top left), arrows move between squares, Enter places or plays again, Esc goes back.
- **Themes:** Reef, Space and Candy. Synthesized sound effects (no audio files) and vibration.
- **Play:** https://divydev.github.io/FreeGames/tic-tac-toe/ (also an Android app, built from `tic-tac-toe-android/`)

### Stacklets Rescue (`gem-quest/`)
A level-based falling-block puzzle game (made from Stacklets' engine). Each level starts with junk rows that hide something: odd levels hide **critters trapped in bubbles** to rescue, even levels hide **treasures** to collect. Clear the rows they sit in to free them all before you run out of pieces. What you find depends on the theme: fish and pearls (Reef), aliens and star crystals (Space), bunnies and golden acorns (Forest), gummy bears and lollipops (Candy), penguins and golden fish (Arctic), baby dragons and dragon eggs (Volcano), ghosts and sweets (Haunted), baby bats and amethysts (Bat Cave), paper cranes and gold stars (Paper Craft).

- **Journey map:** 50 levels in five worlds, each with its own theme (Settings → Theme → *Match world*, the default) and its own twist:
  - World 1, Coral Cove (levels 1–10): learn the basics
  - World 2, Bat Cave (11–20): **rising rows**: every few pieces a new junk row pushes up from the bottom
  - World 3, Frost Peak (21–30): **ice blocks**: a row clear only melts the ice, so frozen blocks need clearing twice (later levels add rising rows too)
  - World 4, Lava Falls (31–40): **lava bombs** count down with every piece; clear their row before they reach zero
  - World 5, Haunted Hollow (41–50): **ghost blocks** fade in and out of sight, and the levels mix every twist
- **Stars:** each level earns 1–3 stars: 3 for using at most 60% of the pieces, 2 for at most 80%. Finishing a level unlocks the next.
- **Powers unlock as you go:** Bomb (level 2), Magnet (4), Laser (6), Lightning (8), the Undo button (10, three undos per level), Drill (12), Rainbow (14), Quake (16), **Seeker** (18, new: flies to the 2 nearest critters or treasures and frees them), Paint (22), Patch (24), Tiny (26), Freeze (28), **Fireball** (32, burns a 3-wide hole 4 rows deep), **Bonus +5** (36, five extra pieces), **Cross** (42, clears its row and column) and **Chill** (46, adds 5 to every lava bomb timer). Each new power is introduced on the level that unlocks it.
- **Same look and feel as Stacklets:** cute blocks with faces, themed row clears, nine themes with their own music, phone and desktop layouts, Bar / Thumb / gesture controls, and the same keyboard keys (plus U to undo).
- **Play:** https://divydev.github.io/FreeGames/gem-quest/ (also an Android app, built from `gem-quest-android/`)

### Tower Tussle (`tower-tussle/`)
A 3D island battle for phones and desktops. Run over bricks to stack them on your back, carry them home to add floors to your keep, and steal from rivals while their archers shoot at you. You against 5 bots, 3-minute matches.

- **Journey:** 6 levels per planet with goals (build N floors, be the tallest, steal bricks, survive, knock out every keep) and 1–3 stars.
- **Planets:** *Earth* (green island, stone castles) and *Mars* (red rock castles with domes, rock bricks, little green alien builders and dust storms that hide you from archers). Pick one for Quick match on the menu.
- **Modes:** *Easy* (slower bots, weaker archers, extra hearts), *Knockout*, where a keep with no bricks left is out and the last keep standing wins, and *Tallest*, where nobody is knocked out and the tallest keep at the bell wins.
- **Rules:** 10 bricks = 1 floor. You can carry up to 20, but a big stack slows you down. An arrow hit, or bumping into a rival who carries less than you, makes you drop the whole stack. After 30 seconds raids open: stand on a rival's pad to steal bricks from their keep. Your archers defend your own. Your builder has hearts: arrows take them away, and with none left you are out for the match (your keep stays). Stand on your own pad to heal.
- **Castle stages:** your tower grows wider and stronger as it gains floors: Each stage also shoots farther. Keep (4 floors), Fort (8, turrets and walls, two-arrow volleys), Castle (13, roofs, gate, fire arrows that hit an area) and Citadel (19, gold roofs, three-arrow volleys). Lose bricks and it crumbles back a stage.
- **Armory:** every match earns coins and XP. Spend coins on five pieces of gear, each from Basic to Leather, Iron and Gold: boots (run faster), backpack (carry up to 30), armor (keep up to half your stack when hit), helmet (shorter stuns) and heart (up to 6 hearts). Your warrior wears what you buy. Higher warrior levels unlock better gear and new powers.
- **Power bricks:** glowing cubes with a coloured ring drop onto the field now and then. *Gold* is worth 3 bricks, *Speed* makes you run faster for a few seconds, *Bomb* makes rivals right next to you drop half their stack, and *Freeze* slows rivals around you.
- **Powers:** pick one in the Armory and charge it by collecting 15 bricks. *Dash* (a burst of speed that knocks over anyone you hit), *Heal* (refills your hearts), *Shield* (blocks arrows and bumps for 5 seconds, level 2), *Rush* (delivered bricks count double for 8 seconds, level 3), *Magnet* (pulls in nearby bricks, level 4) or *Brick Drop* (adds a whole floor at once, level 5). Use it with the round button or Space.
- **Controls:** drag anywhere to run (floating joystick that follows your thumb), or WASD / arrow keys. P pauses. The Settings page (menu or pause) has joystick sensitivity, a floating or fixed joystick, power button side, camera distance and sound.
- **Sound:** synthesized sound effects and music (no audio files).

Play online: https://divydev.github.io/FreeGames/tower-tussle/ (or open `tower-tussle/index.html` in a browser).

### Stacklets (`reef-drop/`)
A falling-block puzzle game made for Android phones. Shapes fall into the well; fill a whole row to clear it.

- **Cute blocks:** blocks have faces that blink, watch the falling piece, cheer when you clear rows and look worried when the stack gets high; each theme has its own face style. Landing pieces squash, and a theme character sweeps across each cleared row (a fish, a bunny, a penguin, a ghost with bats...).
- **Modes:** *Classic*, *Power* or *Super*. In Power mode about 1 in 5 pieces carries a glowing power block that fires when it lands:
  - Bomb: clears a 3×3 area
  - Laser: wipes its whole row
  - Drill: clears the column below it
  - Quake: drops every block down to fill gaps
- **Super mode** adds eight more landing powers and three buttons you can use at any time:
  - Paint: removes every block of the colour it lands on
  - Freeze: slows the fall for 15 seconds
  - Gold: doubles all points for 20 seconds
  - Patch: fills the holes in the bottom 3 rows
  - Tiny: the next 3 pieces are single 1×1 blocks
  - Magnet: pulls the blocks in 3 columns down into the gaps
  - Rainbow: fills the last gap of any row it lands in
  - Lightning: a bolt zaps 8 random blocks
  - Buttons (keys 1, 2, 3): **Swap** the falling piece (2 energy), **Slow-mo** for 10 seconds (3), **Blast** the bottom row (5)
  - Energy: clearing 1 / 2 / 3 / 4 rows at once gives 1 / 3 / 4 / 6 energy, up to 10
- **Scoring:** 1 / 2 / 3 / 4 rows at once = 100 / 300 / 500 / 800 × level, plus a combo bonus (50 × combo × level) for clearing on back-to-back pieces
- **Controls:** swipe to move, tap to rotate, flick down to drop, swipe up to hold. A small button pad on the side does the same things. Keyboard: arrows move/rotate/soft-drop, Space or Enter hard-drops, C holds, P pauses, Enter also starts or resumes.
- **Themes:** ten cartoon worlds, each with its own block style, line-clear effect and moving scenery:
  - Reef: coral pebbles, bubbles, swimming fish
  - Space: glowing neon-tube blocks with one-eyed alien faces, pixel bursts, stardust, a UFO and shooting stars
  - Forest: painted wood blocks, falling leaves, fireflies
  - Candy: jelly sweets, sprinkles, balloons and clouds
  - Arctic: frosted ice cubes, snowflakes, penguins and northern lights
  - Volcano: molten rocks with glowing cracks, rising embers, smoke and a lava river
  - Haunted: cute carved pumpkins, little ghosts, bats and a spooky house on the hill
  - Bat Cave: glowing crystals set in rock (blocks with bat ears and fangs), bat swarms, glowing mushrooms, dripping stalactites and an echoing cave tune
  - Starfield: a glowing animated starfield you fly through (a WebGL shader) that speeds up with the level and jumps to warp on every row clear, glowing crystal blocks with astronaut visors, a rocket that zooms across cleared rows, star bursts and its own space-synth tune
  - Paper Craft: a bright pop-up-book world of folded paper blocks with marker-drawn faces, a cardboard sun on a stick, clouds on strings, paper butterflies, a looping paper plane, scissors that snip cleared rows and confetti

  Scene art lives in `reef-drop/themes/*.svg`.
- **Sound:** synthesized sound effects and an original music track for each theme (its own melody, chords and beat) (no audio files); Settings → Music lets you match the theme or pick any track
- **Settings:** volume, vibration, ghost piece, controls on the left or right

Play online: https://divydev.github.io/FreeGames/reef-drop/ (or open `reef-drop/index.html` in a browser).

# FreeGames core (`core/core.js` + `core/core.css`)

One shared shell so every new game has the same menu, Settings, Dashboard, result popup, sounds and saved data.
A game only draws its board into `FG.stage` and calls `FG.end(...)`. Working example: `core/demo/index.html`.

Status: brainstorm (branch `brainstorm/new-games`). Games built on the core load it by relative path (`../core/core.js`), an agreed exception to the "one self-contained index.html" rule; the Android copy script must copy `core/` too.

## Page skeleton

```html
<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#04283a"><title>Game name</title>
<link rel="icon" href="../hub/icons/app-192.png">
<link rel="stylesheet" href="../core/core.css">
<style>/* game styles: use the theme variables */</style>
</head><body>
<script src="../core/core.js"></script>
<script>
FG.init({ id:'ludo', name:'Ludo', tagline:'...', logo:'<svg ...>', rules:'<ul><li>...</li></ul>',
  modes:[ {id:'cpu', name:'Vs computer', desc:'...', cpu:true, players:[2,4]},
          {id:'pvp', name:'Pass and play', desc:'...', players:[2,4]} ],
  settings:[ {id:'rule', label:'Six to start', options:[['on','On'],['off','Off']], default:'on'} ],
  start(g){ /* build the game inside g.stage */ },
  stop(g){ /* clear timers / listeners when the player leaves */ } });
</script></body></html>
```

## `FG.init(cfg)`
- `id`: storage prefix (`<id>-stats`, `<id>-settings`, ...); use the folder name without dashes.
- `name`, `tagline`, `logo` (inline SVG string, drawn in a 96 px box), `rules` (HTML for "How to play").
- `modes`: list shown as big buttons (the first is highlighted). Per mode: `id`, `name`, `desc`, `badge` (e.g. `'New'`), `cpu:true` (shows the Easy/Medium/Hard picker, `g.level`), `players:[min,max]` (shows a players picker, `g.players`).
- `settings`: extra game settings, shown under the shared ones (Theme, Sound, Volume, Vibration, Computer speed, Show hints). Read with `FG.settings.<id>` or `g.settings.<id>`; `FG.onSettings((id,all)=>...)` to react live (for example redraw a canvas when the theme changes).
- `levelLabel:'Difficulty'`: renames the Easy/Medium/Hard picker for games without a computer opponent (and hides Computer speed).
- `hints:false` hides the Show hints setting. `scoreLow:true` when a lower score is better (time, moves).
- `start(g)`: called for every new game. `g = {mode, modeName, cpu, level, players, settings, stage, over}`; you can store your own state on `g`.
- `stop(g)`: called when a running game is left or restarted: clear intervals, timeouts, rAF loops, listeners.

## Calls for games
- `FG.status(html)`: the line above the board ("Your turn", "Red rolled 6").
- `FG.end({outcome, score, text, detail, title, delay})`: game over. `outcome`: `'win' | 'loss' | 'draw' | 'done'` (done = solo/puzzle finished). Records stats per mode/level/players, plays a sound, confetti on win/done, shows the popup with Menu / Play again. In pass-and-play use `outcome:'done'` and `title:'Red wins!'`.
- `FG.sfx(name)`: `tap move place capture roll pop error win lose draw tick`. `FG.buzz(ms)`: vibration.
- `FG.wait(ms)`: promise; computer delays, scaled by the Computer speed setting.
- `FG.toast(text)`, `FG.modal(title, html, [[label, fn, hot]], closable)`, `FG.closeModal()`.
- `FG.css('accent')`: theme colour for canvas drawing. `FG.playerColors()`: 4 player colours (`--p1..--p4`).
- `FG.store.get(key, default)` / `FG.store.set(key, value)`: prefixed localStorage (JSON).
- `FG.rand(n)`, `FG.shuffle(arr)`, `FG.el(tag, class, html)`, `FG.esc(text)`.
- `FG.guardLeave(false)`: Back leaves without the "Leave this game?" question (for short games).
- `FG.start(modeId)`, `FG.toMenu()`, `FG.current`.

## Theme variables (CSS)
`--bg1 --bg2 --panel --panel2 --line --accent --accent-d --on-accent --accent2 --gold --text --muted --good --bad --p1 --p2 --p3 --p4 --board --board2 --shadow`. Themes: reef (default), space, forest, candy (light). Never hard-code colours a theme should change; draw boards with `--board`/`--board2`.

## Ready-made classes
`.fg-btn` (`.hot` for the main one), `.fg-seg` (segmented buttons with `aria-pressed`), `.fg-field`, `.fg-tile`.

## Back button / Escape
Core handles it: closes the popup or Settings, leaves the Dashboard, asks "Leave this game?" during a game, and at the menu goes to the hub (`../index.html`) or minimizes the Android app.

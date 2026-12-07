[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/Minghixn/point-and-click-game/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/Minghixn/point-and-click-game/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

# The Last Light of Gull Rock

A complete original point-and-click adventure, built for make.fun's
**"Make the best point and click game"** bounty ($100 in USDC).

Bounty: https://make.fun/bounty/best-point-and-click-game-20261206-2000

## The game

Storm night on Gull Rock. The great lamp is dark, and the ship
*Merryweather* is an hour from the rocks. You are **Wren**, the lighthouse
keeper's apprentice, on your first night alone — with **Old Marlow**, keeper
for forty years, watching from his stool by the fire.

Three things stand between the ship and the rocks:

1. **Oil the great lantern** — the Brass Key will not light it; the Oil Can
   in your satchel will.
2. **Read the tide chart** — locked in the oak chart cabinet. Marlow gave
   you the brass key this morning.
3. **Watch the sea** — look out the round window, see the *Merryweather*
   running before the storm, and light the lamp before high tide at nine.

Marlow remembers everything you do: his advice changes as the night goes
on, and he has a different word for you when the ship turns away.

## How to play

- **Mouse:** click a glowing hotspot to look at it, talk to it, or open it.
  Click the Brass Key or the Oil Can in the inventory strip, then click
  where to use it. The cursor names whatever it rests on.
- **Keyboard:** `Tab` walks the hotspots, `Enter` uses the focused one,
  `1` / `2` pick the key and the oil can, `Esc` puts an object away,
  `H` shows help, `R` starts the night again.
- **Goal:** oil the lantern, read the chart, look out the window — then
  light the lamp and bring the *Merryweather* home.

## How to run it

No build step, no network, no assets to download. Serve `game/` with any
static server and open `game/index.html` in a desktop browser:

```sh
cd game && python3 -m http.server 8080
# open http://localhost:8080/
```

Everything on screen is drawn by the canvas code in `game/src/` — the
painted cottage, the storm, Wren and Marlow are all original art made for
this game. The game is split into files with one job each:

| File | Job |
| --- | --- |
| `game/src/config.js` | Canvas size, palette, hotspot geometry |
| `game/src/story.js` | Dialogue, puzzle logic, what Marlow remembers |
| `game/src/scene.js` | The painted cottage, storm, lantern, cabinet |
| `game/src/characters.js` | Wren and Old Marlow |
| `game/src/inventory.js` | The satchel strip: key and oil can |
| `game/src/dialogue.js` | The dialogue box and the ending banner |
| `game/src/input.js` | Mouse, keyboard, and the cursor that talks back |
| `game/src/main.js` | Game state, frame loop, wiring |

## The entry program

`main.ts` (Node 22, standard library only) copies `game/` and
`screenshots/` to `/output` and writes `/output/dossier.json` with the
vendored `vendor/makefun-game.ts` library:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see `LICENSE`.

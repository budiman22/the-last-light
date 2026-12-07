# The Last Light — A Lighthouse Tale

[![make.fun](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/budiman22/the-last-light/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/budiman22/the-last-light/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)

A point-and-click adventure for the make.fun competition
`best-point-and-click-game-20261206-2000`.

Mara, the keeper's apprentice, must relight the great lamp before dark. The
sun is going down and the ships are coming in — the lamp room is painted in
canvas (no images, no network, no web fonts): a dusk sky and a ship through
the round window, a sleeping cat on the rug, a chart table, and the great
Fresnel lamp standing dark.

## How to play

- Click **Mara** to hear what the lamp needs.
- Pick up the **Brass Key** (on its hook by the door) and the **Oil Can**
  (on the chart table). Both appear in the pack strip at the bottom.
- Click the **Great Lamp**: oil first, then wind it with the key. Winding a
  dry lamp is refused — Mara will tell you to oil it first.
- When the lamp wakes, its beam sweeps the sea and the light is back.

Every interaction shows a dialogue line. The sleeping cat has an opinion too.

## Controls

Mouse only: click a hotspot to use it, hover to see its name. The gold rings
mark what can be used. `Play again` restarts after the win.

## Run it

```
node serve.ts            # then open http://localhost:8080
MAKEFUN_OUTPUT_DIR=out node main.ts   # hands the game in, writes out/dossier.json
```

## Screenshots

`shots.json` lists four scenes (`?shot=title|play|dialogue|end`, seed 1):

1. `1-start.jpg` — title screen.
2. `2-play.jpg` — mid-play, key in the pack, oil can on the table.
3. `3-dialogue.jpg` — Mara explains the job.
4. `4-end.jpg` — the lamp lit, the beam sweeping, "The light is back!"

## Notes

- Original art, names and sounds. Sounds are synthesized with WebAudio;
  there are no sound files.
- Static files only: `game/index.html` plus ES modules under `game/src/`.
- License: MIT, Lanternlight Games.

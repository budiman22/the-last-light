# The Last Light — A Lighthouse Tale

A point-and-click adventure built for the make.fun competition
`best-point-and-click-game-20261206-2000` (bounty ended 7 Dec 2026;
results in).

Mara, the keeper's apprentice, must relight the great lamp before dark. The
sun is going down and the ships are coming in — the lamp room is painted in
canvas (no images, no network, no web fonts): a dusk sky and a ship through
the round window, a sleeping cat on the rug, a chart table, and the great
Fresnel lamp standing dark.

## Prerequisites

- Node.js 22 or later — check with `node --version`.
- A desktop browser such as Chrome to play-test the game.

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

> **Do not open `game/index.html` directly in the browser.** The game loads
> ES modules (`<script type="module">`), and browsers block module scripts
> opened via `file://` (CORS), so the game will fail to load. Serve it over
> HTTP first with `node serve.ts`:

```
node serve.ts               # then open http://localhost:8080
node serve.ts --port 9000   # or pick another port, then open http://localhost:9000
```

To hand the game in:

```
MAKEFUN_OUTPUT_DIR=out node main.ts   # writes out/dossier.json
```

Without `MAKEFUN_OUTPUT_DIR`, the output is written to `/output` at the
filesystem root, which may need root permission — run with `sudo`, or set
the variable to a writable folder as above. `dossier.json` is the summary
of the entry that the make.fun competition judges read.

## Screenshots

`shots.json` lists four scenes (`?shot=title|play|dialogue|end`, seed 1):

1. `1-start.jpg` — title screen.
2. `2-play.jpg` — mid-play, key in the pack, oil can on the table.
3. `3-dialogue.jpg` — Mara explains the job.
4. `4-end.jpg` — the lamp lit, the beam sweeping, "The light is back!"

## Notes

- Original art, names and sounds. Sounds are synthesized with WebAudio;
  there are no sound files.
- Static files served over HTTP: `game/index.html` plus ES modules under
  `game/src/`. They are plain static files, but they must be served (see
  "Run it" above) — opening them straight from disk does not work.
- License: MIT, Lanternlight Games.

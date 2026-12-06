# The Last Light — A Lighthouse Tale

A complete, original point-and-click adventure. Mara, the keeper's
apprentice, must relight the great lamp before dark — or the ships will
have no light to steer by.

## The story

Dusk is falling over the bay. The great lamp in the lighthouse is cold and
dark, and the ships are already on the horizon. Mara has one evening to
bring the light back: oil the lamp, wind it with the brass key, and let the
beam sweep the sea again.

## How to play

- **Point and click.** Click a hotspot to interact with it. Hovering shows
  its name.
- **The three hotspots:** the Great Lamp (centre), the Brass Key (hanging
  by the chart on the right wall), and the Oil Can (on the shelf, left).
- **Pick things up.** Click the Brass Key and the Oil Can to put them in
  your pack (the wooden strip at the bottom).
- **Use them.** Click an object in your pack to select it, then click the
  Great Lamp to use it there. Oil first, then wind it with the key.
- **Talk to Mara.** Click Mara herself and she will remind you what to do.
- **Win.** Light the lamp and the beam sweeps the bay — the ships are safe.
  Click to play again.
- Keyboard: Enter or Space starts the game (or returns to the title after
  a win).

## What you will see

- A painted lamp room: a round window over a dusk sea, the great brass
  Fresnel lamp, a chart table, a sleeping cat, and Mara with her lantern.
- A dialogue line from Mara for every step, and a pack with two objects.
- The lamp changes as you work: dry, then oiled, then lit, with a warm
  beam sweeping the sea.

## Files

- `main.ts` — the program that hands the game in (Node 22): it copies
  `game/` and `screenshots/` to the output and writes `dossier.json`.
- `vendor/makefun-game.ts` — the make.fun library, copied from the kit
  unchanged.
- `game/` — the playable game as static files: `index.html` and its ES
  modules under `game/src/` (config, world, render, input, shots, main).
  No build step, no network request, no external images or fonts — every
  pixel is drawn on canvas.
- `screenshots/` — four real renders of the game's own code: the title,
  mid-play (both objects in the pack), a dialogue moment, and the win.
- `shots.json` — the four screenshot scenes (`?shot=title|play|dialogue|end`).
- `serve.ts` — a tiny local server for play-testing.

## Play it

Serve it locally and open it in a desktop browser:

```sh
node serve.ts
# open http://localhost:8080
```

Or open `game/index.html` from any static server. It plays offline, with
keyboard and mouse, from its own files only.

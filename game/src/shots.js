// Screenshot scenes: `?shot=title|play|dialogue|end` (with `?seed=1`) sets the
// world to a fixed, deterministic state so each render is identical every run.
// The clock is frozen in shot mode so pulses and the beam do not drift.
import { LINES } from './config.js';

export const SHOTS = ['title', 'play', 'dialogue', 'end'];

export function shotFromUrl(url) {
  const params = new URL(url, 'http://localhost').searchParams;
  const shot = params.get('shot');
  return SHOTS.includes(shot) ? shot : null;
}

export function applyShot(world, shot) {
  world.frozen = true;
  world.time = 2.0;
  world.beamAngle = -0.5;
  world.hover = null;
  world.flash = null;
  if (shot === 'title') {
    world.screen = 'title';
    world.line = LINES.intro;
    return;
  }
  if (shot === 'play') {
    // Mid-play: the key is already in the pack, the oil can waits on the table.
    world.screen = 'play';
    world.hasKey = true;
    world.line = LINES.takeKey;
    return;
  }
  if (shot === 'dialogue') {
    // Mara is talking the player through the job.
    world.screen = 'play';
    world.hasKey = true;
    world.hasOil = true;
    world.line = LINES.mara;
    return;
  }
  // end: the lamp is lit, the beam sweeps, the win overlay shows.
  world.screen = 'won';
  world.hasKey = true;
  world.lampOiled = true;
  world.lampWound = true;
  world.line = LINES.lampWind;
}

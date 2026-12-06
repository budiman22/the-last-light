// The Last Light — world state and the rules of the lamp room.
// The player picks up the Brass Key and the Oil Can, then uses them on the
// Great Lamp: oil first, then wind it with the key. Key before oil is refused.
import { CONFIG, HOTSPOTS, LINES } from './config.js';

export function createWorld() {
  return {
    seed: CONFIG.seed,
    screen: 'title', // 'title' | 'play' | 'won'
    hasKey: false,
    hasOil: false,
    lampOiled: false,
    lampWound: false,
    line: LINES.intro,
    // Seconds since the scene started; drives the pulsing markers and the beam.
    time: 0,
    // Fixed beam angle used by the end screenshot so it renders identically.
    beamAngle: -0.5,
    // When true (screenshot scenes) the clock stops so the render is identical.
    frozen: false,
    hover: null, // hotspot id under the cursor, or null
    // A short flash on a hotspot right after it is used, for feedback.
    flash: null,
  };
}

export function resetWorld(world) {
  const fresh = createWorld();
  fresh.screen = 'play';
  fresh.line = LINES.intro;
  Object.assign(world, fresh);
}

// Which hotspots are still usable right now (their markers stay visible).
export function activeHotspots(world) {
  const out = ['lamp', 'mara', 'cat'];
  if (!world.hasKey) out.push('key');
  if (!world.hasOil) out.push('oil');
  return out;
}

// The lamp is the only hotspot whose answer depends on what the player carries.
function useLamp(world) {
  if (world.lampWound) return LINES.lampLit;
  if (!world.lampOiled) {
    if (world.hasKey && !world.hasOil) return LINES.lampKeyFirst; // wrong order, refused kindly
    if (world.hasOil) {
      world.lampOiled = true;
      world.hasOil = false; // the can is emptied into the lamp
      return LINES.lampPour;
    }
    return LINES.lampDry;
  }
  // The lamp is oiled; only the key can finish the job.
  if (world.hasKey) {
    world.lampWound = true;
    world.screen = 'won';
    return LINES.lampWind;
  }
  return LINES.lampNeedKey;
}

// Handle a click on a hotspot id. Returns the sound to play, if any.
export function clickHotspot(world, id) {
  if (world.screen === 'title') {
    world.screen = 'play';
    world.line = LINES.intro;
    return 'blip';
  }
  if (world.screen === 'won') return null;
  let sound = 'blip';
  switch (id) {
    case 'key':
      if (world.hasKey) world.line = LINES.already;
      else {
        world.hasKey = true;
        world.line = LINES.takeKey;
        sound = 'chime';
      }
      break;
    case 'oil':
      if (world.hasOil || world.lampOiled) world.line = LINES.already;
      else {
        world.hasOil = true;
        world.line = LINES.takeOil;
        sound = 'chime';
      }
      break;
    case 'lamp': {
      const before = world.lampOiled;
      world.line = useLamp(world);
      if (world.lampOiled && !before) sound = 'pour';
      else if (world.screen === 'won') sound = 'fanfare';
      break;
    }
    case 'mara':
      world.line = world.lampOiled ? LINES.maraAfterOil : LINES.mara;
      break;
    case 'cat':
      world.line = LINES.cat;
      sound = 'purr';
      break;
    default:
      return null;
  }
  world.flash = { id, until: world.time + 0.6 };
  return sound;
}

// Hit-test a canvas point against the hotspots, nearest first. Returns an id or null.
export function hotspotAt(x, y) {
  let best = null;
  let bestD = Infinity;
  for (const [id, h] of Object.entries(HOTSPOTS)) {
    const d = Math.hypot(x - h.x, y - h.y);
    if (d <= h.r && d < bestD) {
      best = id;
      bestD = d;
    }
  }
  return best;
}

// Inventory contents, in strip order: exactly two objects.
export function inventory(world) {
  return [
    { id: 'key', name: 'Brass Key', taken: world.hasKey, spent: false },
    { id: 'oil', name: 'Oil Can', taken: world.hasOil, spent: world.lampOiled },
  ];
}

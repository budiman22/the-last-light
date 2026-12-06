// The screenshot scenes behind ?shot=title|play|dialogue|end. Each one sets
// the world to a fixed, real state — the same states a player reaches by
// clicking — so the frame is what the game really looks like and the same
// seed always gives the same frame.
import { LINES } from './config.js';
import { SCREEN_PLAY, SCREEN_TITLE, SCREEN_WIN, clickHotspot, resetWorld } from './world.js';
import { HOT_KEY, HOT_LAMP, HOT_OIL } from './config.js';

/**
 * Set `world` to the named scene and return the screen to draw over it.
 * - title: the title screen over the fresh room.
 * - play: both objects in the pack, the lamp still cold, Mara's hint showing.
 * - dialogue: the key just taken, Mara's line about it showing.
 * - end: the lamp lit, the win screen up.
 */
export function stageShot(name, world) {
  if (name === 'play') {
    resetWorld(world);
    clickHotspot(world, HOT_KEY);
    clickHotspot(world, HOT_OIL);
    world.dialogue = LINES.lampCold;
    world.selected = null;
    return { screen: SCREEN_PLAY, hover: HOT_LAMP };
  }
  if (name === 'dialogue') {
    resetWorld(world);
    clickHotspot(world, HOT_KEY);
    world.dialogue = LINES.keyTaken;
    return { screen: SCREEN_PLAY, hover: 'mara' };
  }
  if (name === 'end') {
    resetWorld(world);
    clickHotspot(world, HOT_KEY);
    clickHotspot(world, HOT_OIL);
    clickHotspot(world, HOT_LAMP); // pour the oil in
    clickHotspot(world, HOT_LAMP); // wind it with the key: the lamp lights
    world.dialogue = LINES.win;
    return { screen: SCREEN_WIN, hover: null };
  }
  // title (and any other name): the fresh room under the title screen.
  resetWorld(world);
  world.screen = SCREEN_TITLE;
  return { screen: SCREEN_TITLE, hover: null };
}

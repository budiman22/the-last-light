// The world: one lamp room, two objects, one lamp to light. The whole game
// is this state plus the clicks that move it. Nothing here draws anything.
import { HOT_KEY, HOT_LAMP, HOT_OIL, ITEM_KEY, ITEM_OIL, LINES } from './config.js';

export const SCREEN_TITLE = 'title';
export const SCREEN_PLAY = 'play';
export const SCREEN_WIN = 'win';

/** A fresh world: nothing collected, the lamp cold, Mara waiting. */
export function createWorld() {
  return {
    screen: SCREEN_TITLE,
    hasKey: false,
    hasOil: false,
    lampOiled: false,
    lampLit: false,
    selected: null, // ITEM_KEY | ITEM_OIL | null
    dialogue: LINES.intro,
    dialogueSpeaker: 'Mara',
    moves: 0,
    time: 0,
  };
}

/** Reset the world to its fresh state (play again). */
export function resetWorld(world) {
  const fresh = createWorld();
  fresh.screen = SCREEN_PLAY;
  Object.assign(world, fresh);
}

/** Pick up an item (adds it to the pack). Returns the line Mara says. */
function takeItem(world, item) {
  if (item === ITEM_KEY) {
    world.hasKey = true;
    world.selected = ITEM_KEY;
    return LINES.keyTaken;
  }
  world.hasOil = true;
  world.selected = ITEM_OIL;
  return LINES.oilTaken;
}

/**
 * Use the selected pack item on the lamp. Returns the line Mara says.
 * Oil first, then the key winds it. Using the wrong thing, or the right
 * thing in the wrong order, says so instead of failing silently.
 */
function useOnLamp(world) {
  if (world.lampLit) return LINES.lampLit;
  if (world.selected === ITEM_OIL) {
    if (world.lampOiled) return LINES.lampOiledNeedKey;
    world.lampOiled = true;
    world.selected = ITEM_KEY;
    return LINES.oilUsed;
  }
  if (world.selected === ITEM_KEY) {
    if (!world.lampOiled) return LINES.lampDryKey;
    world.lampLit = true;
    world.screen = SCREEN_WIN;
    return LINES.keyUsed;
  }
  // No item selected: a hint for the lamp's current state.
  if (!world.hasOil && !world.hasKey) return LINES.lampCold;
  if (!world.lampOiled) return LINES.lampCold;
  return LINES.lampOiledNeedKey;
}

/**
 * A click on a hotspot (lamp, key hook or oil shelf). Returns nothing; the
 * world and its dialogue change. `id` is one of HOT_LAMP, HOT_KEY, HOT_OIL.
 */
export function clickHotspot(world, id) {
  if (world.screen !== SCREEN_PLAY) return;
  world.moves += 1;
  if (id === HOT_KEY) {
    world.dialogue = world.hasKey ? LINES.keyAlready : takeItem(world, ITEM_KEY);
    return;
  }
  if (id === HOT_OIL) {
    world.dialogue = world.hasOil ? LINES.oilAlready : takeItem(world, ITEM_OIL);
    return;
  }
  // The lamp.
  world.dialogue = useOnLamp(world);
}

/** A click on Mara: she repeats the objective, fitted to the lamp's state. */
export function clickMara(world) {
  if (world.screen !== SCREEN_PLAY) return;
  world.moves += 1;
  world.dialogue = world.lampOiled ? LINES.hintMaraOiled : LINES.hintMara;
}

/** A click on a pack slot: select that item (or deselect it). */
export function clickPackSlot(world, slot) {
  if (world.screen !== SCREEN_PLAY) return;
  const item = slot === 0 ? ITEM_KEY : ITEM_OIL;
  const has = item === ITEM_KEY ? world.hasKey : world.hasOil;
  if (!has) return;
  world.selected = world.selected === item ? null : item;
}

/** The pack's contents, in slot order (null for an empty slot). */
export function packItems(world) {
  return [world.hasKey ? ITEM_KEY : null, world.hasOil ? ITEM_OIL : null];
}

/** Advance the clock (dust motes drift, the lit lamp flickers). */
export function stepWorld(world, dt) {
  world.time += dt;
}

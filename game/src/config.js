// The Last Light — a point-and-click lighthouse tale.
// Every tuning number, colour, hotspot and line in one place.
// The playfield is a fixed 1280x720 logical area; the renderer scales it to
// the window, so no rule below depends on the screen size.

export const FIELD = { width: 1280, height: 720, floorY: 600 };

/** The simulation's fixed step, in seconds (the game is mostly event-driven). */
export const STEP = 1 / 60;

/** Item ids. The pack holds exactly these two objects. */
export const ITEM_KEY = 'key';
export const ITEM_OIL = 'oil';

/** Hotspot ids. Exactly three, and all three stay usable for the whole game. */
export const HOT_LAMP = 'lamp';
export const HOT_KEY = 'keyHook';
export const HOT_OIL = 'oilShelf';

/** Hotspot rectangles in logical coordinates (the lamp is the big one, centre). */
export const HOTSPOTS = {
  [HOT_LAMP]: { x: 545, y: 185, w: 200, h: 375, label: 'The Great Lamp' },
  [HOT_KEY]: { x: 975, y: 255, w: 110, h: 110, label: 'Brass Key' },
  [HOT_OIL]: { x: 150, y: 285, w: 150, h: 115, label: 'Oil Can' },
};

/** Mara, the keeper's apprentice, stands here (her click box). */
export const MARA = { x: 330, y: 400, w: 120, h: 235, label: 'Mara' };

/** Inventory strip: two slots, bottom centre. */
export const PACK = {
  x: 430, y: 638, w: 420, h: 72,
  slots: [
    { x: 470, y: 648, w: 62, h: 52 },
    { x: 560, y: 648, w: 62, h: 52 },
  ],
};

/** Dialogue bubble, above the pack. */
export const DIALOGUE = { x: 290, y: 548, w: 700, h: 78 };

export const PALETTE = {
  backdrop: '#14101d',
  wall: '#3a2a1e',
  wallDark: '#2c1f15',
  floor: '#4a3220',
  floorDark: '#3a2617',
  wood: '#6b4423',
  woodLight: '#8a5a2e',
  brass: '#c9973f',
  brassLight: '#f2c94c',
  brassDark: '#8a6420',
  glass: '#bfe3e8',
  skyTop: '#2b2350',
  skyMid: '#b6546a',
  skyLow: '#f08a4b',
  sea: '#274b63',
  seaLight: '#3f7d9e',
  lampGlow: '#ffd98a',
  lampHot: '#fff3c4',
  ink: '#2b1d12',
  parchment: '#f3e3bd',
  parchmentDark: '#d9c08a',
  text: '#f5ead0',
  muted: '#cbb98f',
  maraCloak: '#2e6f6a',
  maraCloakDark: '#1f4d4a',
  maraSkin: '#e8b98a',
  maraHair: '#5a3a22',
  cat: '#d98a3d',
};

export const FONT = 'Georgia, "Times New Roman", serif';
export const FONT_UI = 'system-ui, -apple-system, "Segoe UI", sans-serif';

/** Dialogue lines. Mara speaks them; the bubble shows the latest one. */
export const LINES = {
  intro: 'The lamp is dark, and night is coming. I have to light it — oil first, then wind it with the key.',
  lampCold: 'The lamp is cold and dry. It needs oil — and a winding with the brass key.',
  lampDryKey: 'The starter turns, but there is no oil to burn. Oil first.',
  lampOiledNeedKey: 'Oil glugs into the lamp. Now wind it with the brass key.',
  lampLit: 'The light is back! The ships are safe tonight.',
  keyTaken: 'A brass key! It winds the lamp\u2019s starter.',
  keyAlready: 'The hook is empty now — the key is in my pack.',
  oilTaken: 'The oil can — still half full. Good.',
  oilAlready: 'The shelf is empty now — the oil can is in my pack.',
  oilUsed: 'Oil glugs into the lamp. Now wind it with the brass key.',
  keyUsed: 'The key turns... the wick catches! Light!',
  hintMara: 'Oil the lamp, then wind it with the brass key. The ships are counting on us.',
  hintMaraOiled: 'The lamp has oil. Wind it with the brass key, and we are done.',
  win: 'The light is back! The ships are safe tonight. Well done, Mara.',
};

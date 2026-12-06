// The Last Light — configuration: canvas size, palette, layout and dialogue.
// All art is painted on canvas at runtime; there are no image or font files.
export const CONFIG = {
  width: 1280,
  height: 720,
  seed: 1,
  title: 'The Last Light',
  subtitle: 'A Lighthouse Tale',
};

// Warm dusk palette for the lamp room and the sky outside the round window.
export const PALETTE = {
  wallTop: '#5a4636',
  wallBottom: '#3d2f24',
  floor: '#6b4a2f',
  floorDark: '#54371f',
  wood: '#7a5230',
  woodDark: '#5d3c22',
  brass: '#c9973f',
  brassDark: '#8a6a26',
  gold: '#f2c14e',
  goldSoft: '#ffd97a',
  glassDark: '#2b3440',
  glassLit: '#ffe9a8',
  skyTop: '#2e1a4e',
  skyMid: '#7a2d5e',
  skyLow: '#e2703a',
  sea: '#1d3557',
  seaLight: '#2f5d8a',
  ink: '#f5ead6',
  inkDim: '#cbb98f',
  panel: 'rgba(20, 14, 10, 0.82)',
  panelEdge: '#c9973f',
};

// Hotspot geometry in canvas coordinates (x, y, radius, label).
export const HOTSPOTS = {
  lamp: { x: 760, y: 330, r: 115, label: 'Great Lamp' },
  key: { x: 1150, y: 235, r: 34, label: 'Brass Key' },
  oil: { x: 330, y: 468, r: 38, label: 'Oil Can' },
  mara: { x: 1050, y: 470, r: 62, label: 'Mara' },
  cat: { x: 560, y: 618, r: 48, label: 'Sleeping Cat' },
};

// Every line the game can say. Mara speaks; the rest is narration.
export const LINES = {
  intro:
    "Mara: 'The sun is going down and the great lamp is still dark. We have to light it before the ships come in.'",
  mara:
    "Mara: 'The lamp needs oil first, then a good winding with the brass key. The oil can is on the chart table.'",
  maraAfterOil:
    "Mara: 'Good — the wick is drinking the oil. Now wind it with the brass key and the light will wake.'",
  takeKey: 'Picked up the Brass Key. It is heavy, warm, and smells faintly of lamp oil.',
  takeOil: 'Picked up the Oil Can. It sloshes — still half full. Good.',
  already: 'Already in my pack.',
  lampDry: 'The great lamp stands dark. Its glass is cold, and the reservoir is dry.',
  lampKeyFirst:
    "Mara shakes her head. 'Not yet — the wick is dry. Winding it now would only grind the gears. Oil first.'",
  lampPour: 'You pour the oil in, slow and steady. The wick drinks it up, dark and glistening.',
  lampNeedKey: 'The lamp is oiled and ready. Now it needs winding — the brass key should fit the crank.',
  lampWind:
    'The key turns, the gears catch, and — light! The great lamp wakes, and its beam sweeps out over the sea.',
  lampLit: 'The lamp burns bright and steady. The ships will see us tonight.',
  cat: 'The cat sleeps on, unimpressed by lighthouses. It purrs in its sleep.',
  win: 'The light is back!',
  winSub: 'The beam sweeps the sea, and the ships turn for home.',
};

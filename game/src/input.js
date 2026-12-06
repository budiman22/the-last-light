// Pointer input: hover tooltips, click hit-testing, and the win screen's button.
import { CONFIG, HOTSPOTS } from './config.js';
import { clickHotspot, hotspotAt, resetWorld } from './world.js';

// Convert a mouse event to canvas coordinates (the canvas is scaled by CSS).
export function eventPoint(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * CONFIG.width,
    y: ((event.clientY - rect.top) / rect.height) * CONFIG.height,
  };
}

// The "Play again" button on the win overlay.
function playAgainAt(x, y) {
  return x >= CONFIG.width / 2 - 90 && x <= CONFIG.width / 2 + 90 && y >= 210 && y <= 258;
}

export function attachInput(canvas, world, playSound) {
  canvas.addEventListener('mousemove', (event) => {
    const { x, y } = eventPoint(canvas, event);
    world.hover = world.screen === 'play' ? hotspotAt(x, y) : null;
    canvas.style.cursor = world.hover || (world.screen === 'won' && playAgainAt(x, y)) ? 'pointer' : 'default';
  });
  canvas.addEventListener('mouseleave', () => {
    world.hover = null;
  });
  canvas.addEventListener('click', (event) => {
    const { x, y } = eventPoint(canvas, event);
    if (world.screen === 'won') {
      if (playAgainAt(x, y)) {
        resetWorld(world);
        playSound('blip');
      }
      return;
    }
    if (world.screen === 'title') {
      const sound = clickHotspot(world, null);
      if (sound) playSound(sound);
      return;
    }
    const id = hotspotAt(x, y);
    if (!id) return;
    const sound = clickHotspot(world, id);
    if (sound) playSound(sound);
  });
}

// Pointer and keyboard input for a point-and-click game. The pointer's
// logical position (in the 1280x720 field) is tracked for hover tooltips;
// clicks are delivered as one-shot events with their logical coordinates.
import { FIELD, HOTSPOTS, MARA, PACK } from './config.js';

export const ACTION_NONE = 0;

export function createInput(canvas, view) {
  let hover = null; // hotspot id, 'mara', 'pack0', 'pack1', or null
  let click = null; // {x, y} logical, taken once
  let confirm = false; // Enter/Space, taken once

  function toLogical(event) {
    const rect = canvas.getBoundingClientRect();
    const scaleX = FIELD.width / rect.width;
    const scaleY = FIELD.height / rect.height;
    return {
      x: (event.clientX - rect.left) * scaleX,
      y: (event.clientY - rect.top) * scaleY,
    };
  }

  function pick(p) {
    for (const [id, hs] of Object.entries(HOTSPOTS)) {
      if (p.x >= hs.x && p.x <= hs.x + hs.w && p.y >= hs.y && p.y <= hs.y + hs.h) return id;
    }
    if (p.x >= MARA.x && p.x <= MARA.x + MARA.w && p.y >= MARA.y && p.y <= MARA.y + MARA.h) return 'mara';
    for (let i = 0; i < PACK.slots.length; i += 1) {
      const s = PACK.slots[i];
      if (p.x >= s.x && p.x <= s.x + s.w && p.y >= s.y && p.y <= s.y + s.h) return `pack${i}`;
    }
    return null;
  }

  canvas.addEventListener('pointermove', (event) => {
    hover = pick(toLogical(event));
  });
  canvas.addEventListener('pointerdown', (event) => {
    click = toLogical(event);
  });
  window.addEventListener('keydown', (event) => {
    if (event.code === 'Enter' || event.code === 'Space') {
      if (!event.repeat) confirm = true;
      event.preventDefault();
    }
  });

  return {
    /** The hotspot (or 'mara' / 'pack0' / 'pack1') under the pointer. */
    hover() {
      return hover;
    },
    /** The last click's logical position, taken once. */
    takeClick() {
      const taken = click;
      click = null;
      return taken;
    },
    /** A fresh Enter/Space press, taken once. */
    takeConfirm() {
      const taken = confirm;
      confirm = false;
      return taken;
    },
    /** Which hotspot (if any) a logical point falls on. */
    pick,
  };
}

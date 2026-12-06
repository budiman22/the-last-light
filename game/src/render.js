// The Last Light — every pixel is painted here with the canvas 2D API.
// No images, no network, no web fonts: the lamp room, the dusk sky, the sea,
// the ship, Mara, the cat and the lamp are all drawn from code.
import { CONFIG, HOTSPOTS, LINES, PALETTE } from './config.js';
import { activeHotspots, inventory } from './world.js';
import { makeRandom, range } from './random.js';

const TAU = Math.PI * 2;

export function render(ctx, world) {
  const { width: W, height: H } = CONFIG;
  ctx.clearRect(0, 0, W, H);
  drawRoom(ctx, W, H);
  drawWindow(ctx, world);
  drawChartTable(ctx, world);
  drawLamp(ctx, world);
  drawCat(ctx, world);
  drawMara(ctx, world);
  drawKey(ctx, world);
  drawOilCan(ctx, world);
  if (world.screen === 'won') drawBeam(ctx, world);
  drawMarkers(ctx, world);
  drawInventory(ctx, world);
  drawDialogue(ctx, world);
  if (world.screen === 'title') drawTitle(ctx);
  if (world.screen === 'won') drawWin(ctx, world);
  if (world.hover && world.screen === 'play') drawTooltip(ctx, world);
}

// ---- the room ----

function drawRoom(ctx, W, H) {
  const wall = ctx.createLinearGradient(0, 0, 0, H);
  wall.addColorStop(0, PALETTE.wallTop);
  wall.addColorStop(1, PALETTE.wallBottom);
  ctx.fillStyle = wall;
  ctx.fillRect(0, 0, W, H);
  // Stone courses on the wall.
  ctx.strokeStyle = 'rgba(0,0,0,0.18)';
  ctx.lineWidth = 2;
  for (let y = 60; y < 600; y += 74) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(W, y);
    ctx.stroke();
  }
  // Wooden floor.
  ctx.fillStyle = PALETTE.floor;
  ctx.fillRect(0, 600, W, 120);
  ctx.strokeStyle = PALETTE.floorDark;
  ctx.lineWidth = 3;
  for (let y = 622; y < 720; y += 24) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(W, y);
    ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(0,0,0,0.25)';
  ctx.lineWidth = 1;
  for (let x = 40; x < W; x += 160) {
    ctx.beginPath();
    ctx.moveTo(x, 600);
    ctx.lineTo(x + 24, 720);
    ctx.stroke();
  }
  // A braided rug under the cat.
  ctx.fillStyle = '#7a3b2e';
  ctx.beginPath();
  ctx.ellipse(560, 640, 150, 34, 0, 0, TAU);
  ctx.fill();
  ctx.strokeStyle = '#c9973f';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.ellipse(560, 640, 132, 26, 0, 0, TAU);
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(560, 640, 104, 18, 0, 0, TAU);
  ctx.stroke();
}

// ---- the round window: dusk sky, sea and a ship ----

function drawWindow(ctx, world) {
  const rand = makeRandom(world.seed);
  const { x, y, r } = { x: 300, y: 240, r: 140 };
  ctx.save();
  ctx.beginPath();
  ctx.arc(x, y, r, 0, TAU);
  ctx.clip();
  // Dusk sky.
  const sky = ctx.createLinearGradient(0, y - r, 0, y + r);
  sky.addColorStop(0, PALETTE.skyTop);
  sky.addColorStop(0.55, PALETTE.skyMid);
  sky.addColorStop(1, PALETTE.skyLow);
  ctx.fillStyle = sky;
  ctx.fillRect(x - r, y - r, r * 2, r * 2);
  // Early stars.
  ctx.fillStyle = 'rgba(255,255,255,0.85)';
  for (let i = 0; i < 26; i++) {
    const sx = x - r + rand() * r * 2;
    const sy = y - r + rand() * r * 0.9;
    ctx.fillRect(sx, sy, 2, 2);
  }
  // The low sun, half sunk.
  ctx.fillStyle = '#ffb347';
  ctx.beginPath();
  ctx.arc(x + 52, y + 52, 26, 0, TAU);
  ctx.fill();
  ctx.fillStyle = 'rgba(255,179,71,0.25)';
  ctx.beginPath();
  ctx.arc(x + 52, y + 52, 44, 0, TAU);
  ctx.fill();
  // The sea.
  ctx.fillStyle = PALETTE.sea;
  ctx.fillRect(x - r, y + 62, r * 2, r);
  ctx.strokeStyle = PALETTE.seaLight;
  ctx.lineWidth = 2;
  for (let i = 0; i < 5; i++) {
    const wy = y + 82 + i * 18;
    ctx.beginPath();
    for (let wx = x - r; wx <= x + r; wx += 14) {
      const wob = Math.sin(wx * 0.05 + i * 1.7 + world.seed) * 3;
      if (wx === x - r) ctx.moveTo(wx, wy + wob);
      else ctx.lineTo(wx, wy + wob);
    }
    ctx.stroke();
  }
  // A small ship making for the light.
  ctx.fillStyle = '#14100c';
  ctx.beginPath();
  ctx.moveTo(x - 78, y + 96);
  ctx.lineTo(x - 30, y + 96);
  ctx.lineTo(x - 38, y + 110);
  ctx.lineTo(x - 70, y + 110);
  ctx.closePath();
  ctx.fill();
  ctx.fillRect(x - 58, y + 62, 4, 34);
  ctx.beginPath();
  ctx.moveTo(x - 54, y + 66);
  ctx.lineTo(x - 30, y + 82);
  ctx.lineTo(x - 54, y + 92);
  ctx.closePath();
  ctx.fill();
  // Two birds heading home.
  ctx.strokeStyle = '#14100c';
  ctx.lineWidth = 2;
  for (const [bx, by] of [[x - 90, y - 52], [x - 62, y - 68]]) {
    ctx.beginPath();
    ctx.moveTo(bx - 8, by);
    ctx.quadraticCurveTo(bx - 3, by - 6, bx, by);
    ctx.quadraticCurveTo(bx + 3, by - 6, bx + 8, by);
    ctx.stroke();
  }
  ctx.restore();
  // Brass frame and mullions.
  ctx.strokeStyle = PALETTE.brass;
  ctx.lineWidth = 12;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, TAU);
  ctx.stroke();
  ctx.strokeStyle = PALETTE.brassDark;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(x - r, y);
  ctx.lineTo(x + r, y);
  ctx.moveTo(x, y - r);
  ctx.lineTo(x, y + r);
  ctx.stroke();
  ctx.fillStyle = PALETTE.brass;
  ctx.beginPath();
  ctx.arc(x, y, 9, 0, TAU);
  ctx.fill();
}

// ---- the chart table ----

function drawChartTable(ctx, world) {
  // Legs and top.
  ctx.fillStyle = PALETTE.woodDark;
  ctx.fillRect(110, 520, 16, 84);
  ctx.fillRect(390, 520, 16, 84);
  ctx.fillStyle = PALETTE.wood;
  ctx.beginPath();
  ctx.roundRect(88, 492, 344, 30, 6);
  ctx.fill();
  ctx.strokeStyle = PALETTE.woodDark;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(88, 492, 344, 30, 6);
  ctx.stroke();
  // A sea chart, a compass and an ink bottle.
  ctx.fillStyle = '#e8d9b0';
  ctx.save();
  ctx.translate(210, 470);
  ctx.rotate(-0.08);
  ctx.fillRect(-70, -22, 140, 44);
  ctx.restore();
  ctx.strokeStyle = '#8a7a55';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(160, 462);
  ctx.lineTo(260, 478);
  ctx.moveTo(250, 452);
  ctx.lineTo(170, 482);
  ctx.stroke();
  ctx.strokeStyle = PALETTE.brass;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(150, 478, 13, 0, TAU);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(150, 478);
  ctx.lineTo(159, 470);
  ctx.stroke();
  ctx.fillStyle = '#20242e';
  ctx.beginPath();
  ctx.roundRect(392, 462, 18, 26, 4);
  ctx.fill();
}

// ---- the great Fresnel lamp ----

function drawLamp(ctx, world) {
  const cx = 760;
  const lit = world.lampWound;
  const oiled = world.lampOiled;
  // Pedestal.
  ctx.fillStyle = '#2e2620';
  ctx.beginPath();
  ctx.roundRect(cx - 95, 540, 190, 26, 6);
  ctx.fill();
  ctx.fillStyle = PALETTE.brassDark;
  ctx.fillRect(cx - 14, 500, 28, 44);
  ctx.fillStyle = PALETTE.brass;
  ctx.beginPath();
  ctx.roundRect(cx - 105, 492, 210, 16, 6);
  ctx.fill();
  // Glow behind the glass when lit.
  if (lit) {
    const glow = ctx.createRadialGradient(cx, 330, 20, cx, 330, 260);
    glow.addColorStop(0, 'rgba(255, 220, 130, 0.55)');
    glow.addColorStop(1, 'rgba(255, 220, 130, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(cx - 260, 70, 520, 520);
  }
  // Glass panels: dark and cold, or warm and lit; amber when freshly oiled.
  const glass = lit ? PALETTE.glassLit : oiled ? '#4a3a22' : PALETTE.glassDark;
  ctx.fillStyle = glass;
  ctx.beginPath();
  ctx.roundRect(cx - 82, 210, 164, 280, 18);
  ctx.fill();
  // Fresnel ribs.
  ctx.strokeStyle = lit ? 'rgba(120, 80, 20, 0.5)' : 'rgba(255,255,255,0.14)';
  ctx.lineWidth = 3;
  for (let i = 1; i < 6; i++) {
    const yy = 210 + (i * 280) / 6;
    ctx.beginPath();
    ctx.moveTo(cx - 78, yy);
    ctx.lineTo(cx + 78, yy);
    ctx.stroke();
  }
  // A soft highlight so the unlit glass reads as glass, not a black box.
  if (!lit) {
    ctx.fillStyle = 'rgba(255,255,255,0.07)';
    ctx.beginPath();
    ctx.roundRect(cx - 70, 222, 26, 256, 12);
    ctx.fill();
  }
  // The bulb / flame heart.
  ctx.fillStyle = lit ? '#fff6cf' : '#1a2027';
  ctx.beginPath();
  ctx.ellipse(cx, 350, 26, 52, 0, 0, TAU);
  ctx.fill();
  if (lit) {
    ctx.fillStyle = 'rgba(255, 246, 207, 0.5)';
    ctx.beginPath();
    ctx.ellipse(cx, 350, 44, 78, 0, 0, TAU);
    ctx.fill();
  }
  // Brass frame: uprights, top cap and finial.
  ctx.strokeStyle = PALETTE.brass;
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.moveTo(cx - 82, 210);
  ctx.lineTo(cx - 82, 490);
  ctx.moveTo(cx + 82, 210);
  ctx.lineTo(cx + 82, 490);
  ctx.stroke();
  ctx.fillStyle = PALETTE.brass;
  ctx.beginPath();
  ctx.moveTo(cx - 92, 212);
  ctx.lineTo(cx + 92, 212);
  ctx.lineTo(cx + 70, 176);
  ctx.lineTo(cx - 70, 176);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.arc(cx, 168, 10, 0, TAU);
  ctx.fill();
  // The winding crank on the lamp's side.
  ctx.strokeStyle = PALETTE.brassDark;
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(cx + 96, 440, 16, 0, TAU);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(cx + 96, 440);
  ctx.lineTo(cx + 112, 424);
  ctx.stroke();
}

// The beam sweeps out of the lamp once it is lit.
function drawBeam(ctx, world) {
  const cx = 760;
  const cy = 350;
  const a = world.beamAngle;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(a);
  const beam = ctx.createLinearGradient(0, 0, 900, 0);
  beam.addColorStop(0, 'rgba(255, 232, 160, 0.5)');
  beam.addColorStop(1, 'rgba(255, 232, 160, 0)');
  ctx.fillStyle = beam;
  ctx.beginPath();
  ctx.moveTo(0, -14);
  ctx.lineTo(900, -150);
  ctx.lineTo(900, 150);
  ctx.lineTo(0, 14);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

// ---- the sleeping cat ----

function drawCat(ctx, world) {
  const rand = makeRandom(world.seed + 7);
  ctx.fillStyle = '#b06a35';
  ctx.beginPath();
  ctx.ellipse(560, 624, 52, 22, 0, 0, TAU);
  ctx.fill();
  // Curled tail.
  ctx.strokeStyle = '#b06a35';
  ctx.lineWidth = 12;
  ctx.beginPath();
  ctx.arc(560, 624, 34, 0.3, Math.PI * 1.2);
  ctx.stroke();
  // Head, ears and stripes.
  ctx.fillStyle = '#b06a35';
  ctx.beginPath();
  ctx.arc(600, 612, 20, 0, TAU);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(588, 598);
  ctx.lineTo(592, 584);
  ctx.lineTo(600, 596);
  ctx.closePath();
  ctx.moveTo(606, 596);
  ctx.lineTo(614, 584);
  ctx.lineTo(616, 600);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#7a4a22';
  ctx.lineWidth = 3;
  for (let i = 0; i < 3; i++) {
    const sx = 528 + i * 16 + rand() * 4;
    ctx.beginPath();
    ctx.moveTo(sx, 606);
    ctx.lineTo(sx + 4, 622);
    ctx.stroke();
  }
  // Closed eye.
  ctx.strokeStyle = '#3d2412';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(602, 610, 5, Math.PI * 1.1, Math.PI * 1.9);
  ctx.stroke();
}

// ---- Mara, the keeper's apprentice ----

function drawMara(ctx, world) {
  const x = 1050;
  const y = 470; // feet
  // Dress.
  ctx.fillStyle = '#3f5e78';
  ctx.beginPath();
  ctx.moveTo(x - 26, y);
  ctx.lineTo(x - 18, y - 96);
  ctx.lineTo(x + 18, y - 96);
  ctx.lineTo(x + 26, y);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#e8d9b0';
  ctx.fillRect(x - 18, y - 104, 36, 10);
  // Head and hair.
  ctx.fillStyle = '#e8b88a';
  ctx.beginPath();
  ctx.arc(x, y - 128, 17, 0, TAU);
  ctx.fill();
  ctx.fillStyle = '#4a2e1c';
  ctx.beginPath();
  ctx.arc(x, y - 132, 18, Math.PI, TAU);
  ctx.fill();
  ctx.fillRect(x - 18, y - 132, 6, 26);
  ctx.fillRect(x + 12, y - 132, 6, 26);
  // Arm holding a lantern out to the side.
  ctx.strokeStyle = '#3f5e78';
  ctx.lineWidth = 9;
  ctx.beginPath();
  ctx.moveTo(x + 12, y - 92);
  ctx.lineTo(x + 44, y - 78);
  ctx.stroke();
  // The lantern: warm glass, brass cap, soft glow.
  const glow = ctx.createRadialGradient(x + 52, y - 62, 4, x + 52, y - 62, 46);
  glow.addColorStop(0, 'rgba(255, 200, 90, 0.5)');
  glow.addColorStop(1, 'rgba(255, 200, 90, 0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(x + 52, y - 62, 46, 0, TAU);
  ctx.fill();
  ctx.fillStyle = '#ffd97a';
  ctx.beginPath();
  ctx.roundRect(x + 42, y - 78, 20, 30, 5);
  ctx.fill();
  ctx.fillStyle = PALETTE.brassDark;
  ctx.fillRect(x + 40, y - 82, 24, 6);
  ctx.fillRect(x + 40, y - 48, 24, 5);
  // Boots.
  ctx.fillStyle = '#2e2620';
  ctx.fillRect(x - 22, y - 6, 16, 8);
  ctx.fillRect(x + 6, y - 6, 16, 8);
}

// ---- the brass key on its wall hook ----

function drawKey(ctx, world) {
  if (world.hasKey) return; // it is in the pack now
  const { x, y } = HOTSPOTS.key;
  // Hook.
  ctx.strokeStyle = PALETTE.brassDark;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(x, y - 18, 8, Math.PI, TAU * 0.75);
  ctx.stroke();
  // Key: bow, shaft, teeth.
  ctx.strokeStyle = PALETTE.gold;
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(x, y, 11, 0, TAU);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x, y + 11);
  ctx.lineTo(x, y + 34);
  ctx.stroke();
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(x, y + 26);
  ctx.lineTo(x + 12, y + 26);
  ctx.moveTo(x, y + 34);
  ctx.lineTo(x + 9, y + 34);
  ctx.stroke();
}

// ---- the oil can on the chart table ----

function drawOilCan(ctx, world) {
  if (world.hasOil || world.lampOiled) return; // emptied into the lamp, or carried
  const { x, y } = HOTSPOTS.oil;
  ctx.fillStyle = '#8c2f26';
  ctx.beginPath();
  ctx.roundRect(x - 20, y - 6, 40, 34, 6);
  ctx.fill();
  ctx.fillStyle = '#6e231c';
  ctx.beginPath();
  ctx.moveTo(x + 18, y + 2);
  ctx.lineTo(x + 34, y - 16);
  ctx.lineTo(x + 38, y - 12);
  ctx.lineTo(x + 22, y + 8);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = PALETTE.brassDark;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(x - 2, y - 10, 12, Math.PI * 1.1, Math.PI * 1.9);
  ctx.stroke();
  ctx.fillStyle = PALETTE.brass;
  ctx.fillRect(x - 6, y - 14, 12, 8);
}

// ---- hotspot markers, inventory, dialogue, overlays ----

function drawMarkers(ctx, world) {
  if (world.screen !== 'play') return;
  const pulse = 0.5 + 0.5 * Math.sin(world.time * 3);
  for (const id of activeHotspots(world)) {
    const h = HOTSPOTS[id];
    const r = h.r * 0.32 + pulse * 5;
    ctx.strokeStyle = `rgba(242, 193, 78, ${0.55 + pulse * 0.45})`;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(h.x, h.y - h.r * 0.55, r, 0, TAU);
    ctx.stroke();
    ctx.fillStyle = `rgba(255, 217, 122, ${0.7 + pulse * 0.3})`;
    ctx.beginPath();
    ctx.arc(h.x, h.y - h.r * 0.55, 3.5, 0, TAU);
    ctx.fill();
  }
  // A brief ring where the player just clicked.
  if (world.flash && world.time < world.flash.until) {
    const h = HOTSPOTS[world.flash.id];
    const left = world.flash.until - world.time;
    ctx.strokeStyle = `rgba(255, 217, 122, ${left})`;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(h.x, h.y, h.r * (1.1 - left * 0.25), 0, TAU);
    ctx.stroke();
  }
}

function drawInventory(ctx, world) {
  const { width: W } = CONFIG;
  ctx.fillStyle = 'rgba(15, 10, 8, 0.85)';
  ctx.fillRect(0, 664, W, 56);
  ctx.strokeStyle = PALETTE.brassDark;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, 664);
  ctx.lineTo(W, 664);
  ctx.stroke();
  ctx.fillStyle = PALETTE.inkDim;
  ctx.font = '13px sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('Pack:', 24, 692);
  const items = inventory(world);
  items.forEach((item, i) => {
    const sx = 96 + i * 190;
    const sy = 672;
    ctx.strokeStyle = item.taken || item.spent ? PALETTE.gold : 'rgba(203,185,143,0.4)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(sx, sy, 170, 40, 8);
    ctx.stroke();
    ctx.fillStyle = item.taken || item.spent ? 'rgba(242,193,78,0.14)' : 'rgba(255,255,255,0.03)';
    ctx.beginPath();
    ctx.roundRect(sx, sy, 170, 40, 8);
    ctx.fill();
    ctx.fillStyle = item.taken || item.spent ? PALETTE.ink : 'rgba(203,185,143,0.45)';
    ctx.font = '15px sans-serif';
    ctx.fillText(item.taken ? `◆ ${item.name}` : item.spent ? `◇ ${item.name} (used)` : `○ ${item.name}`, sx + 14, sy + 21);
  });
  ctx.textAlign = 'right';
  ctx.fillStyle = PALETTE.inkDim;
  ctx.fillText('Click the lamp, the key, the oil can — or Mara.', W - 24, 692);
  ctx.textAlign = 'left';
}

function wrapText(ctx, text, maxWidth) {
  const words = text.split(' ');
  const lines = [];
  let line = '';
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else line = test;
  }
  if (line) lines.push(line);
  return lines;
}

function drawDialogue(ctx, world) {
  if (world.screen === 'title' || world.screen === 'won') return;
  const { width: W } = CONFIG;
  // The dialogue sits at the top so it never covers the cat on the rug.
  ctx.fillStyle = PALETTE.panel;
  ctx.beginPath();
  ctx.roundRect(24, 12, W - 48, 58, 10);
  ctx.fill();
  ctx.strokeStyle = PALETTE.panelEdge;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.roundRect(24, 12, W - 48, 58, 10);
  ctx.stroke();
  ctx.fillStyle = PALETTE.ink;
  ctx.font = '16px sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  const lines = wrapText(ctx, world.line, W - 96);
  lines.slice(0, 2).forEach((ln, i) => ctx.fillText(ln, 48, 32 + i * 20));
}

function drawTitle(ctx) {
  const { width: W, height: H } = CONFIG;
  ctx.fillStyle = 'rgba(10, 6, 12, 0.72)';
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = PALETTE.goldSoft;
  ctx.font = '64px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(CONFIG.title, W / 2, 250);
  ctx.fillStyle = PALETTE.ink;
  ctx.font = 'italic 26px Georgia, serif';
  ctx.fillText(CONFIG.subtitle, W / 2, 312);
  ctx.fillStyle = PALETTE.inkDim;
  ctx.font = '18px sans-serif';
  ctx.fillText('The sun is going down. The great lamp is dark.', W / 2, 380);
  ctx.fillText('Pick up the key and the oil can — then wake the light.', W / 2, 410);
  const pulse = 0.6 + 0.4 * Math.sin(Date.now() / 400);
  ctx.fillStyle = `rgba(242, 193, 78, ${pulse})`;
  ctx.font = '20px sans-serif';
  ctx.fillText('— Click to begin —', W / 2, 490);
  ctx.textAlign = 'left';
}

function drawWin(ctx, world) {
  const { width: W } = CONFIG;
  ctx.fillStyle = 'rgba(10, 6, 12, 0.45)';
  ctx.fillRect(0, 0, W, 300);
  ctx.fillStyle = PALETTE.goldSoft;
  ctx.font = '54px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(LINES.win, W / 2, 120);
  ctx.fillStyle = PALETTE.ink;
  ctx.font = 'italic 22px Georgia, serif';
  ctx.fillText(LINES.winSub, W / 2, 168);
  // Play again button.
  ctx.fillStyle = PALETTE.brass;
  ctx.beginPath();
  ctx.roundRect(W / 2 - 90, 210, 180, 48, 10);
  ctx.fill();
  ctx.fillStyle = '#241a10';
  ctx.font = '20px sans-serif';
  ctx.fillText('Play again', W / 2, 235);
  ctx.textAlign = 'left';
}

function drawTooltip(ctx, world) {
  const h = HOTSPOTS[world.hover];
  if (!h) return;
  ctx.font = '14px sans-serif';
  const label = h.label;
  const tw = ctx.measureText(label).width + 20;
  const tx = Math.min(Math.max(h.x - tw / 2, 8), CONFIG.width - tw - 8);
  const ty = h.y - h.r - 34;
  ctx.fillStyle = 'rgba(15, 10, 8, 0.9)';
  ctx.beginPath();
  ctx.roundRect(tx, ty, tw, 26, 6);
  ctx.fill();
  ctx.strokeStyle = PALETTE.gold;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.roundRect(tx, ty, tw, 26, 6);
  ctx.stroke();
  ctx.fillStyle = PALETTE.goldSoft;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, tx + tw / 2, ty + 14);
  ctx.textAlign = 'left';
}

// Drawing only: the world's state and the current screen in, pixels out.
// The 1280x720 playfield is scaled to fit the window and centred, the margin
// filled with the backdrop colour. Everything is drawn with canvas paths and
// gradients — a painted lamp room, no images, no network.
import { DIALOGUE, FIELD, FONT, FONT_UI, HOTSPOTS, HOT_KEY, HOT_LAMP, HOT_OIL, ITEM_KEY, ITEM_OIL, LINES, MARA, PACK, PALETTE } from './config.js';
import { SCREEN_PLAY, SCREEN_TITLE, SCREEN_WIN, packItems } from './world.js';

export { SCREEN_PLAY, SCREEN_TITLE, SCREEN_WIN };

const TAU = Math.PI * 2;

function rr(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function ellipse(ctx, x, y, rx, ry) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, TAU);
}

export function createRenderer(canvas) {
  const ctx = canvas.getContext('2d');
  const view = { scale: 1, x: 0, y: 0 };

  function resize() {
    const ratio = window.devicePixelRatio || 1;
    const width = Math.round(window.innerWidth * ratio);
    const height = Math.round(window.innerHeight * ratio);
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }
    const scale = Math.min(width / FIELD.width, height / FIELD.height);
    view.scale = scale;
    view.x = (width - FIELD.width * scale) / 2;
    view.y = (height - FIELD.height * scale) / 2;
  }

  function frame() {
    resize();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = PALETTE.backdrop;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.setTransform(view.scale, 0, 0, view.scale, view.x, view.y);
  }

  // ---- the room ----

  function drawWall() {
    // Warm wood planks.
    ctx.fillStyle = PALETTE.wall;
    ctx.fillRect(0, 0, FIELD.width, FIELD.floorY);
    ctx.strokeStyle = 'rgba(0,0,0,0.25)';
    ctx.lineWidth = 2;
    for (let x = 0; x <= FIELD.width; x += 86) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, FIELD.floorY);
      ctx.stroke();
    }
    ctx.fillStyle = 'rgba(255,220,160,0.05)';
    ctx.fillRect(0, 0, FIELD.width, 120);
    // Wainscot rail.
    ctx.fillStyle = PALETTE.woodDark;
    ctx.fillRect(0, 470, FIELD.width, 14);
    ctx.fillStyle = PALETTE.wood;
    ctx.fillRect(0, 470, FIELD.width, 5);
    // Floor planks.
    ctx.fillStyle = PALETTE.floor;
    ctx.fillRect(0, FIELD.floorY, FIELD.width, FIELD.height - FIELD.floorY);
    ctx.strokeStyle = 'rgba(0,0,0,0.35)';
    ctx.lineWidth = 2;
    for (let y = FIELD.floorY + 30; y < FIELD.height; y += 30) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(FIELD.width, y);
      ctx.stroke();
    }
    ctx.fillStyle = 'rgba(255,200,120,0.06)';
    ctx.fillRect(0, FIELD.floorY, FIELD.width, 40);
  }

  function drawWindow(time) {
    const cx = 1010;
    const cy = 185;
    const r = 112;
    // Dusk sky.
    const sky = ctx.createLinearGradient(cx, cy - r, cx, cy + r);
    sky.addColorStop(0, PALETTE.skyTop);
    sky.addColorStop(0.55, PALETTE.skyMid);
    sky.addColorStop(1, PALETTE.skyLow);
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, TAU);
    ctx.clip();
    ctx.fillStyle = sky;
    ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
    // Low sun.
    const sun = ctx.createRadialGradient(cx - 28, cy + 38, 4, cx - 28, cy + 38, 60);
    sun.addColorStop(0, 'rgba(255,240,200,0.95)');
    sun.addColorStop(0.4, 'rgba(255,180,90,0.55)');
    sun.addColorStop(1, 'rgba(255,150,60,0)');
    ctx.fillStyle = sun;
    ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
    ctx.fillStyle = '#ffe9b0';
    ctx.beginPath();
    ctx.arc(cx - 28, cy + 38, 17, 0, TAU);
    ctx.fill();
    // Sea.
    ctx.fillStyle = PALETTE.sea;
    ctx.fillRect(cx - r, cy + 52, r * 2, r);
    ctx.strokeStyle = 'rgba(140,200,230,0.5)';
    ctx.lineWidth = 2;
    for (let i = 0; i < 3; i += 1) {
      const wy = cy + 66 + i * 14;
      ctx.beginPath();
      for (let x = cx - r; x <= cx + r; x += 14) {
        const y = wy + Math.sin(x * 0.05 + time * 0.7 + i * 2) * 2.5;
        if (x === cx - r) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
    // A small ship on the horizon, waiting for the light.
    ctx.fillStyle = '#1a2233';
    ctx.beginPath();
    ctx.moveTo(cx + 18, cy + 58);
    ctx.lineTo(cx + 62, cy + 58);
    ctx.lineTo(cx + 52, cy + 68);
    ctx.lineTo(cx + 28, cy + 68);
    ctx.closePath();
    ctx.fill();
    ctx.fillRect(cx + 38, cy + 34, 3, 24);
    ctx.beginPath();
    ctx.moveTo(cx + 41, cy + 36);
    ctx.lineTo(cx + 58, cy + 48);
    ctx.lineTo(cx + 41, cy + 48);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
    // Brass porthole frame and crossbars.
    ctx.lineWidth = 12;
    ctx.strokeStyle = PALETTE.brassDark;
    ctx.beginPath();
    ctx.arc(cx, cy, r + 6, 0, TAU);
    ctx.stroke();
    ctx.lineWidth = 5;
    ctx.strokeStyle = PALETTE.brass;
    ctx.beginPath();
    ctx.arc(cx, cy, r + 6, 0, TAU);
    ctx.stroke();
    ctx.lineWidth = 6;
    ctx.strokeStyle = PALETTE.brassDark;
    ctx.beginPath();
    ctx.moveTo(cx - r, cy);
    ctx.lineTo(cx + r, cy);
    ctx.moveTo(cx, cy - r);
    ctx.lineTo(cx, cy + r);
    ctx.stroke();
    ctx.fillStyle = PALETTE.brass;
    ctx.beginPath();
    ctx.arc(cx, cy, 8, 0, TAU);
    ctx.fill();
  }

  function drawLamp(state, time) {
    const cx = 645;
    const baseY = 560;
    // Pedestal.
    ctx.fillStyle = PALETTE.brassDark;
    rr(ctx, cx - 78, baseY - 22, 156, 26, 8);
    ctx.fill();
    ctx.fillStyle = PALETTE.wood;
    ctx.fillRect(cx - 62, baseY - 52, 124, 34);
    ctx.fillStyle = PALETTE.brass;
    ctx.fillRect(cx - 62, baseY - 56, 124, 6);
    // Brass cage posts.
    ctx.strokeStyle = PALETTE.brassDark;
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(cx - 66, baseY - 52);
    ctx.lineTo(cx - 66, 250);
    ctx.moveTo(cx + 66, baseY - 52);
    ctx.lineTo(cx + 66, 250);
    ctx.stroke();
    // Fresnel lens: stacked glass rings, warm when lit.
    const lit = state.lampLit;
    const flicker = lit ? 0.9 + Math.sin(time * 9) * 0.05 + Math.sin(time * 23) * 0.03 : 1;
    const glow = ctx.createRadialGradient(cx, 370, 10, cx, 370, 190);
    if (lit) {
      glow.addColorStop(0, `rgba(255,225,140,${0.85 * flicker})`);
      glow.addColorStop(0.5, `rgba(255,180,80,${0.35 * flicker})`);
      glow.addColorStop(1, 'rgba(255,160,60,0)');
    } else if (state.lampOiled) {
      glow.addColorStop(0, 'rgba(190,220,225,0.20)');
      glow.addColorStop(1, 'rgba(190,220,225,0)');
    } else {
      glow.addColorStop(0, 'rgba(190,220,225,0.10)');
      glow.addColorStop(1, 'rgba(190,220,225,0)');
    }
    ctx.fillStyle = glow;
    ctx.fillRect(cx - 200, 160, 400, 420);
    // Lens body.
    const lensGrad = ctx.createLinearGradient(cx - 70, 0, cx + 70, 0);
    if (lit) {
      lensGrad.addColorStop(0, '#8a6420');
      lensGrad.addColorStop(0.35, '#fff3c4');
      lensGrad.addColorStop(0.65, '#ffd98a');
      lensGrad.addColorStop(1, '#8a6420');
    } else {
      lensGrad.addColorStop(0, '#5a6d72');
      lensGrad.addColorStop(0.35, '#bfe3e8');
      lensGrad.addColorStop(0.65, '#8fb8bd');
      lensGrad.addColorStop(1, '#4a5a5e');
    }
    ctx.fillStyle = lensGrad;
    rr(ctx, cx - 70, 250, 140, 250, 46);
    ctx.fill();
    // Lens rings.
    ctx.strokeStyle = lit ? 'rgba(120,80,10,0.55)' : 'rgba(40,60,66,0.5)';
    ctx.lineWidth = 3;
    for (let i = 0; i < 5; i += 1) {
      const y = 272 + i * 46;
      ctx.beginPath();
      ctx.ellipse(cx, y, 66 - Math.abs(2 - i) * 4, 12, 0, 0, TAU);
      ctx.stroke();
    }
    // Oil sheen once oiled (a small amber gauge on the lens base).
    if (state.lampOiled && !lit) {
      ctx.fillStyle = '#7a4a12';
      rr(ctx, cx - 34, 486, 68, 10, 5);
      ctx.fill();
      ctx.fillStyle = '#f2a93b';
      rr(ctx, cx - 34, 486, 46, 10, 5);
      ctx.fill();
    }
    // Cap and finial.
    ctx.fillStyle = PALETTE.brass;
    ctx.beginPath();
    ctx.moveTo(cx - 78, 252);
    ctx.lineTo(cx + 78, 252);
    ctx.lineTo(cx + 52, 214);
    ctx.lineTo(cx - 52, 214);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = PALETTE.brassLight;
    ctx.beginPath();
    ctx.arc(cx, 204, 10, 0, TAU);
    ctx.fill();
    // The beam, once lit: a warm wedge sweeping out of the window side.
    if (lit) {
      const sweep = (time * 0.35) % TAU;
      const bx = cx + 60;
      const by = 360;
      const beam = ctx.createLinearGradient(bx, by, bx + 420, by - 120);
      beam.addColorStop(0, 'rgba(255,235,170,0.38)');
      beam.addColorStop(1, 'rgba(255,235,170,0)');
      ctx.save();
      ctx.translate(bx, by);
      ctx.rotate(-0.5 + Math.sin(sweep) * 0.35);
      ctx.fillStyle = beam;
      ctx.beginPath();
      ctx.moveTo(0, -14);
      ctx.lineTo(430, -90);
      ctx.lineTo(430, 60);
      ctx.lineTo(0, 14);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
  }

  function drawShelf(state) {
    // Left wall shelf with the oil can.
    ctx.fillStyle = PALETTE.wood;
    ctx.fillRect(140, 392, 190, 12);
    ctx.fillStyle = PALETTE.woodLight;
    ctx.fillRect(140, 392, 190, 4);
    ctx.fillStyle = PALETTE.brassDark;
    ctx.fillRect(150, 404, 8, 18);
    ctx.fillRect(312, 404, 8, 18);
    // Books on the shelf.
    const books = ['#7a4a3a', '#4a6a7a', '#6a7a3a'];
    books.forEach((c, i) => {
      ctx.fillStyle = c;
      ctx.fillRect(258 + i * 16, 356, 13, 36);
    });
    // The oil can (gone once taken).
    if (!state.hasOil) {
      ctx.fillStyle = '#3d3a36';
      rr(ctx, 176, 336, 52, 56, 8);
      ctx.fill();
      ctx.fillStyle = '#5a554e';
      ctx.fillRect(196, 322, 12, 16);
      ctx.strokeStyle = '#2a2724';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(228, 344);
      ctx.quadraticCurveTo(252, 336, 248, 356);
      ctx.stroke();
      ctx.fillStyle = '#c9973f';
      ctx.font = 'bold 13px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText('OIL', 202, 368);
    }
    // A small framed chart above the shelf.
    ctx.fillStyle = '#2c1f15';
    ctx.fillRect(150, 150, 156, 62);
    ctx.fillStyle = PALETTE.parchmentDark;
    ctx.fillRect(156, 156, 144, 50);
    ctx.strokeStyle = '#5a4a2a';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(164, 196);
    ctx.quadraticCurveTo(198, 170, 228, 188);
    ctx.quadraticCurveTo(258, 204, 292, 178);
    ctx.stroke();
    ctx.fillStyle = '#5a4a2a';
    ctx.font = '11px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('THE BAY', 228, 172);
    // A rolled chart leaning on the shelf.
    ctx.fillStyle = PALETTE.parchment;
    ctx.save();
    ctx.translate(300, 330);
    ctx.rotate(0.35);
    ctx.fillRect(-7, -34, 14, 68);
    ctx.restore();
  }

  function drawKeyHook(state) {
    // Right wall hook with the brass key.
    ctx.fillStyle = PALETTE.brassDark;
    ctx.beginPath();
    ctx.arc(1030, 300, 7, 0, TAU);
    ctx.fill();
    ctx.strokeStyle = PALETTE.brassDark;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(1030, 312, 12, Math.PI * 1.15, Math.PI * 1.85);
    ctx.stroke();
    if (!state.hasKey) {
      // The brass key, hanging.
      ctx.save();
      ctx.translate(1030, 336);
      ctx.rotate(0.12);
      ctx.strokeStyle = PALETTE.brassLight;
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.arc(0, -12, 11, 0, TAU);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, -1);
      ctx.lineTo(0, 34);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, 22);
      ctx.lineTo(12, 22);
      ctx.moveTo(0, 30);
      ctx.lineTo(10, 30);
      ctx.stroke();
      ctx.restore();
    }
  }

  function drawTable() {
    // Chart table under the window (decoration).
    ctx.fillStyle = PALETTE.wood;
    ctx.fillRect(880, 470, 260, 14);
    ctx.fillStyle = PALETTE.woodLight;
    ctx.fillRect(880, 470, 260, 4);
    ctx.fillStyle = '#2c1f15';
    ctx.fillRect(896, 484, 10, 116);
    ctx.fillRect(1114, 484, 10, 116);
    // Charts and a compass on the table.
    ctx.fillStyle = PALETTE.parchment;
    ctx.save();
    ctx.translate(960, 452);
    ctx.rotate(-0.08);
    ctx.fillRect(-52, -20, 104, 40);
    ctx.restore();
    ctx.strokeStyle = '#7a5a2a';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(920, 446);
    ctx.lineTo(1000, 458);
    ctx.stroke();
    // A brass compass on the table (a filled disc with one needle, not a ring).
    ctx.fillStyle = PALETTE.brass;
    ctx.beginPath();
    ctx.arc(1090, 452, 15, 0, TAU);
    ctx.fill();
    ctx.fillStyle = '#2b1d12';
    ctx.beginPath();
    ctx.arc(1090, 452, 10, 0, TAU);
    ctx.fill();
    ctx.strokeStyle = '#f2c94c';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(1090, 452);
    ctx.lineTo(1096, 444);
    ctx.stroke();
    // Rug and the sleeping cat.
    ctx.fillStyle = '#6a3a3a';
    ellipse(ctx, 980, 632, 130, 22);
    ctx.fillStyle = '#8a4a4a';
    ellipse(ctx, 980, 632, 104, 16);
    ctx.fillStyle = PALETTE.cat;
    ellipse(ctx, 962, 626, 34, 13);
    ctx.beginPath();
    ctx.arc(930, 620, 12, 0, TAU);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(922, 610);
    ctx.lineTo(920, 600);
    ctx.lineTo(928, 606);
    ctx.closePath();
    ctx.moveTo(936, 610);
    ctx.lineTo(938, 600);
    ctx.lineTo(942, 608);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#8a5a1a';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(988, 622);
    ctx.quadraticCurveTo(1010, 614, 1012, 630);
    ctx.stroke();
  }

  function drawMara(state, time) {
    const x = MARA.x + MARA.w / 2;
    const feetY = 634;
    const breathe = Math.sin(time * 1.4) * 2;
    // Shadow.
    ctx.fillStyle = 'rgba(0,0,0,0.35)';
    ellipse(ctx, x, feetY + 4, 52, 9);
    // Cloak.
    ctx.fillStyle = PALETTE.maraCloak;
    ctx.beginPath();
    ctx.moveTo(x - 34, feetY);
    ctx.quadraticCurveTo(x - 44, 520, x - 26, 470);
    ctx.quadraticCurveTo(x, 452, x + 26, 470);
    ctx.quadraticCurveTo(x + 44, 520, x + 34, feetY);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = PALETTE.maraCloakDark;
    ctx.beginPath();
    ctx.moveTo(x - 34, feetY);
    ctx.quadraticCurveTo(x - 20, 560, x - 12, 470);
    ctx.lineTo(x + 12, 470);
    ctx.quadraticCurveTo(x + 20, 560, x + 34, feetY);
    ctx.closePath();
    ctx.fill();
    // Hood and face.
    ctx.fillStyle = PALETTE.maraCloak;
    ctx.beginPath();
    ctx.arc(x, 442 + breathe * 0.4, 30, 0, TAU);
    ctx.fill();
    ctx.fillStyle = PALETTE.maraSkin;
    ctx.beginPath();
    ctx.arc(x, 446 + breathe * 0.4, 19, 0, TAU);
    ctx.fill();
    ctx.fillStyle = PALETTE.maraHair;
    ctx.beginPath();
    ctx.arc(x, 434 + breathe * 0.4, 19, Math.PI, TAU);
    ctx.fill();
    ctx.fillStyle = '#241a12';
    ctx.beginPath();
    ctx.arc(x - 7, 444 + breathe * 0.4, 2.2, 0, TAU);
    ctx.arc(x + 7, 444 + breathe * 0.4, 2.2, 0, TAU);
    ctx.fill();
    // Her little hand lantern, glowing softly.
    const lx = x + 48;
    const ly = 540 + breathe * 0.4;
    const lg = ctx.createRadialGradient(lx, ly, 2, lx, ly, 46);
    lg.addColorStop(0, 'rgba(255,210,130,0.8)');
    lg.addColorStop(1, 'rgba(255,210,130,0)');
    ctx.fillStyle = lg;
    ctx.fillRect(lx - 48, ly - 48, 96, 96);
    ctx.strokeStyle = PALETTE.maraSkin;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(x + 24, 500);
    ctx.lineTo(lx, ly - 8);
    ctx.stroke();
    ctx.fillStyle = PALETTE.brassDark;
    rr(ctx, lx - 10, ly - 14, 20, 30, 5);
    ctx.fill();
    ctx.fillStyle = '#ffe9b0';
    rr(ctx, lx - 6, ly - 9, 12, 20, 3);
    ctx.fill();
  }

  function drawDust(state, rand) {
    // A few slow dust motes, seeded so a screenshot is stable.
    ctx.fillStyle = 'rgba(255,230,180,0.35)';
    for (let i = 0; i < 26; i += 1) {
      const px = rand() * FIELD.width;
      const py = rand() * 560;
      const r = 1 + rand() * 1.8;
      ctx.beginPath();
      ctx.arc(px, py + Math.sin(state.time * 0.3 + i) * 4, r, 0, TAU);
      ctx.fill();
    }
  }

  // ---- hotspots, dialogue, pack ----

  function drawHotspots(state, hover, time) {
    const pulse = 0.65 + Math.sin(time * 2.4) * 0.35;
    for (const [id, hs] of Object.entries(HOTSPOTS)) {
      const cx = hs.x + hs.w / 2;
      const cy = hs.y + hs.h / 2;
      const isHover = hover === id;
      ctx.save();
      ctx.globalAlpha = isHover ? 1 : 0.55 + pulse * 0.35;
      ctx.strokeStyle = PALETTE.brassLight;
      ctx.lineWidth = isHover ? 3.5 : 2.5;
      ctx.beginPath();
      ctx.arc(cx, cy, 15 + (isHover ? 4 : 0), 0, TAU);
      ctx.stroke();
      ctx.fillStyle = PALETTE.brassLight;
      ctx.beginPath();
      ctx.arc(cx, cy, 4.5, 0, TAU);
      ctx.fill();
      ctx.restore();
      if (isHover) {
        ctx.font = `600 15px ${FONT_UI}`;
        const label = hs.label;
        const w = ctx.measureText(label).width + 22;
        const lx = Math.min(Math.max(cx - w / 2, 8), FIELD.width - w - 8);
        const ly = hs.y - 34;
        ctx.fillStyle = 'rgba(20,14,8,0.92)';
        rr(ctx, lx, ly, w, 26, 13);
        ctx.fill();
        ctx.fillStyle = '#f2c94c';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(label, lx + w / 2, ly + 14);
        ctx.textBaseline = 'alphabetic';
      }
    }
  }

  function drawDialogue(state) {
    const d = DIALOGUE;
    ctx.fillStyle = 'rgba(20,14,8,0.55)';
    rr(ctx, d.x - 6, d.y - 6, d.w + 12, d.h + 12, 14);
    ctx.fill();
    ctx.fillStyle = PALETTE.parchment;
    rr(ctx, d.x, d.y, d.w, d.h, 12);
    ctx.fill();
    ctx.strokeStyle = PALETTE.parchmentDark;
    ctx.lineWidth = 2;
    rr(ctx, d.x + 3, d.y + 3, d.w - 6, d.h - 6, 10);
    ctx.stroke();
    ctx.fillStyle = '#7a5a1a';
    ctx.font = 'bold 13px Georgia, serif';
    ctx.textAlign = 'left';
    ctx.fillText('MARA', d.x + 18, d.y + 22);
    ctx.fillStyle = PALETTE.ink;
    ctx.font = '16px Georgia, serif';
    wrapText(state.dialogue, d.x + 18, d.y + 46, d.w - 36, 21);
  }

  function wrapText(text, x, y, maxWidth, lineHeight) {
    const words = text.split(' ');
    let line = '';
    let yy = y;
    for (const word of words) {
      const test = line ? `${line} ${word}` : word;
      if (ctx.measureText(test).width > maxWidth && line) {
        ctx.fillText(line, x, yy);
        line = word;
        yy += lineHeight;
      } else {
        line = test;
      }
    }
    ctx.fillText(line, x, yy);
  }

  function drawKeyIcon(x, y, s) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s / 40, s / 40);
    ctx.strokeStyle = PALETTE.brassLight;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(0, -10, 10, 0, TAU);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, 30);
    ctx.moveTo(0, 18);
    ctx.lineTo(11, 18);
    ctx.moveTo(0, 26);
    ctx.lineTo(9, 26);
    ctx.stroke();
    ctx.restore();
  }

  function drawOilIcon(x, y, s) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s / 52, s / 52);
    ctx.fillStyle = '#3d3a36';
    rr(ctx, -16, -14, 34, 34, 6);
    ctx.fill();
    ctx.fillStyle = '#5a554e';
    ctx.fillRect(-5, -24, 9, 12);
    ctx.strokeStyle = '#2a2724';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(18, -4);
    ctx.quadraticCurveTo(30, -10, 26, 4);
    ctx.stroke();
    ctx.fillStyle = '#c9973f';
    ctx.font = 'bold 11px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('OIL', 1, 8);
    ctx.restore();
  }

  function drawPack(state) {
    const p = PACK;
    ctx.fillStyle = 'rgba(20,14,8,0.6)';
    rr(ctx, p.x - 8, p.y - 8, p.w + 16, p.h + 16, 12);
    ctx.fill();
    ctx.fillStyle = PALETTE.wood;
    rr(ctx, p.x, p.y, p.w, p.h, 10);
    ctx.fill();
    ctx.fillStyle = PALETTE.muted;
    ctx.font = '600 13px system-ui, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('PACK', p.x + 14, p.y + 40);
    const items = packItems(state);
    p.slots.forEach((slot, i) => {
      const item = items[i];
      const selected = state.selected === item && item !== null;
      ctx.fillStyle = selected ? 'rgba(242,201,76,0.35)' : 'rgba(0,0,0,0.35)';
      rr(ctx, slot.x, slot.y, slot.w, slot.h, 8);
      ctx.fill();
      ctx.strokeStyle = selected ? PALETTE.brassLight : 'rgba(240,220,180,0.4)';
      ctx.lineWidth = selected ? 3 : 1.5;
      rr(ctx, slot.x, slot.y, slot.w, slot.h, 8);
      ctx.stroke();
      if (item === ITEM_KEY) drawKeyIcon(slot.x + slot.w / 2, slot.y + slot.h / 2 + 2, 30);
      else if (item === ITEM_OIL) drawOilIcon(slot.x + slot.w / 2, slot.y + slot.h / 2 + 2, 30);
      else {
        ctx.fillStyle = 'rgba(240,220,180,0.25)';
        ctx.font = '11px system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('empty', slot.x + slot.w / 2, slot.y + slot.h / 2 + 4);
      }
    });
    // A hint about the selected item, right of the slots.
    ctx.fillStyle = PALETTE.text;
    ctx.font = '13px Georgia, serif';
    ctx.textAlign = 'left';
    const hint = state.lampLit
      ? 'The lamp burns bright.'
      : state.selected === ITEM_OIL
        ? 'Oil can — click the lamp to pour it in.'
        : state.selected === ITEM_KEY
          ? 'Brass key — click the lamp to wind it.'
          : state.hasOil && state.hasKey
            ? 'Both in your pack — oil the lamp, then wind it.'
            : 'Pick up the key and the oil can.';
    ctx.fillText(hint, 650, p.y + 30);
    ctx.fillStyle = PALETTE.muted;
    ctx.font = '12px Georgia, serif';
    ctx.fillText('Goal: light the great lamp before dark.', 650, p.y + 52);
  }

  // ---- screens ----

  function drawTitle(state) {
    ctx.fillStyle = 'rgba(12,8,18,0.62)';
    ctx.fillRect(0, 0, FIELD.width, FIELD.height);
    ctx.textAlign = 'center';
    ctx.fillStyle = '#f2c94c';
    ctx.font = '600 26px Georgia, serif';
    ctx.fillText('A LIGHTHOUSE TALE', FIELD.width / 2, 218);
    ctx.fillStyle = PALETTE.text;
    ctx.font = 'bold 84px Georgia, serif';
    ctx.fillText('The Last Light', FIELD.width / 2, 306);
    ctx.fillStyle = PALETTE.muted;
    ctx.font = 'italic 21px Georgia, serif';
    ctx.fillText('Mara, the keeper\u2019s apprentice, must light the great lamp before dark.', FIELD.width / 2, 348);
    ctx.fillStyle = '#2e6f6a';
    rr(ctx, FIELD.width / 2 - 130, 396, 260, 56, 28);
    ctx.fill();
    ctx.strokeStyle = PALETTE.brassLight;
    ctx.lineWidth = 2;
    rr(ctx, FIELD.width / 2 - 130, 396, 260, 56, 28);
    ctx.stroke();
    ctx.fillStyle = '#f5ead0';
    ctx.font = '600 22px Georgia, serif';
    ctx.fillText('Click to begin', FIELD.width / 2, 432);
    ctx.fillStyle = PALETTE.muted;
    ctx.font = '15px Georgia, serif';
    ctx.fillText('Point and click: pick things up, use them on the lamp.', FIELD.width / 2, 486);
  }

  function drawWin(state) {
    ctx.fillStyle = 'rgba(12,8,18,0.45)';
    ctx.fillRect(0, 0, FIELD.width, FIELD.height);
    ctx.textAlign = 'center';
    ctx.fillStyle = '#ffe9b0';
    ctx.font = 'bold 64px Georgia, serif';
    ctx.fillText('The light is back!', FIELD.width / 2, 300);
    ctx.fillStyle = PALETTE.text;
    ctx.font = 'italic 23px Georgia, serif';
    ctx.fillText('The ships are safe tonight. Well done, Mara.', FIELD.width / 2, 346);
    ctx.fillStyle = PALETTE.muted;
    ctx.font = '17px Georgia, serif';
    ctx.fillText('Click to play again', FIELD.width / 2, 396);
  }

  function drawVignette() {
    const g = ctx.createRadialGradient(640, 360, 300, 640, 360, 760);
    g.addColorStop(0, 'rgba(0,0,0,0)');
    g.addColorStop(1, 'rgba(0,0,0,0.38)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, FIELD.width, FIELD.height);
  }

  // ---- the one draw ----

  /**
   * Draw the game. `state` is the world, `screen` is title/play/win, and
   * `hover` is the hotspot id (or 'mara') under the pointer, or null.
   */
  function draw(state, screen, hover) {
    frame();
    drawWall();
    drawWindow(state.time);
    drawShelf(state);
    drawKeyHook(state);
    drawTable();
    drawLamp(state, state.time);
    drawMara(state, state.time);
    // Dust, seeded per frame from the clock so it shimmers but never jumps.
    const rand = mulberry(state.time);
    drawDust(state, rand);
    drawVignette();
    if (screen === SCREEN_TITLE) {
      drawTitle(state);
      return;
    }
    drawHotspots(state, hover, state.time);
    drawDialogue(state);
    drawPack(state);
    if (screen === SCREEN_WIN) drawWin(state);
  }

  // A tiny deterministic pseudo-random source from a number (for dust).
  function mulberry(seedFloat) {
    let a = Math.floor(seedFloat * 1000) >>> 0;
    return function next() {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  return { draw, view };
}

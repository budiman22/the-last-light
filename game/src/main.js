// Boot and the one loop: clicks move the world, the renderer paints what is
// there. The game moves between three screens: title, play and win.
//
// ?seed=N fixes the dust and flicker. ?shot=title|play|dialogue|end (with
// &seed=N) stages that scene instead of running the loop, paints it twice and
// sets window.__shotReady for a screenshot.
import { STEP } from './config.js';
import { createWorld, clickHotspot, clickMara, clickPackSlot, resetWorld, stepWorld, SCREEN_PLAY, SCREEN_TITLE, SCREEN_WIN } from './world.js';
import { createInput } from './input.js';
import { createRenderer } from './render.js';
import { stageShot } from './shots.js';

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
const seedParam = Number.parseInt(params.get('seed') ?? '', 10);
const seed = Number.isInteger(seedParam) ? seedParam : 20261207;

const canvas = document.getElementById('game');
const status = document.getElementById('status');
const world = createWorld();
const renderer = createRenderer(canvas);

/** A soft click (WebAudio, generated — no files). Silent when audio is off. */
let audio = null;
function plip(freq = 520, dur = 0.07) {
  try {
    audio = audio || new (window.AudioContext || window.webkitAudioContext)();
    const osc = audio.createOscillator();
    const gain = audio.createGain();
    osc.type = 'sine';
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.08, audio.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + dur);
    osc.connect(gain);
    gain.connect(audio.destination);
    osc.start();
    osc.stop(audio.currentTime + dur);
  } catch {
    // Audio unavailable: the game plays on silently.
  }
}
function chime() {
  plip(660, 0.18);
  setTimeout(() => plip(880, 0.22), 140);
  setTimeout(() => plip(1320, 0.3), 300);
}

function runShot(name) {
  const scene = stageShot(name, world);
  let painted = 0;
  function paint() {
    renderer.draw(world, scene.screen, scene.hover || null);
    painted += 1;
    if (painted < 2) requestAnimationFrame(paint);
    else window.__shotReady = true;
  }
  requestAnimationFrame(paint);
}

function runGame() {
  const input = createInput(canvas, renderer.view);
  let screen = SCREEN_TITLE;
  let last = performance.now();

  function announce(message) {
    status.textContent = message;
  }

  function startGame() {
    resetWorld(world);
    screen = SCREEN_PLAY;
    announce('Playing. Light the great lamp before dark.');
  }

  function handleClick() {
    const p = input.takeClick();
    if (!p) return;
    if (screen === SCREEN_TITLE) {
      plip(440, 0.08);
      startGame();
      return;
    }
    if (screen === SCREEN_WIN) {
      plip(440, 0.08);
      screen = SCREEN_TITLE;
      world.screen = SCREEN_TITLE;
      announce('The Last Light. Press Enter or click to start.');
      return;
    }
    // Play: what did the click land on?
    const target = input.pick(p);
    if (target === 'mara') {
      clickMara(world);
      plip(600, 0.06);
    } else if (target === 'pack0' || target === 'pack1') {
      clickPackSlot(world, target === 'pack0' ? 0 : 1);
      plip(700, 0.05);
    } else if (target) {
      const before = world.lampLit;
      clickHotspot(world, target);
      if (world.lampLit && !before) chime();
      else plip(520, 0.06);
    }
    announce(world.dialogue);
  }

  function frame(now) {
    requestAnimationFrame(frame);
    const dt = Math.min((now - last) / 1000, 0.25);
    last = now;
    if (input.takeConfirm() && (screen === SCREEN_TITLE || screen === SCREEN_WIN)) {
      if (screen === SCREEN_WIN) {
        screen = SCREEN_TITLE;
        world.screen = SCREEN_TITLE;
      } else {
        startGame();
      }
    }
    handleClick();
    // The world turns to the win screen the moment the lamp lights.
    if (world.lampLit && screen === SCREEN_PLAY) screen = SCREEN_WIN;
    stepWorld(world, dt);
    renderer.draw(world, screen, screen === SCREEN_PLAY ? input.hover() : null);
  }

  announce('The Last Light. Press Enter or click to start.');
  requestAnimationFrame(frame);
}

if (shot) runShot(shot);
else runGame();

// The Last Light — bootstrap: the animation loop, the WebAudio sounds, and
// the `?shot=` hook. No network requests, no external assets.
import { CONFIG } from './config.js';
import { createWorld } from './world.js';
import { render } from './render.js';
import { attachInput } from './input.js';
import { applyShot, shotFromUrl } from './shots.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
canvas.width = CONFIG.width;
canvas.height = CONFIG.height;

const world = createWorld();
// A read-only handle for automated checks (the end-to-end test reads the
// state and the current line through it). It changes nothing in the game.
window.__lastLight = world;
const shot = shotFromUrl(window.location.href);
if (shot) applyShot(world, shot);

// ---- sounds: everything is synthesized with WebAudio, no sound files ----
let audio = null;
function ensureAudio() {
  if (!audio) {
    try {
      audio = new (window.AudioContext || window.webkitAudioContext)();
    } catch {
      audio = null;
    }
  }
  if (audio && audio.state === 'suspended') audio.resume();
  return audio;
}

function tone(freq, dur, type = 'sine', gain = 0.12, when = 0) {
  const ac = ensureAudio();
  if (!ac) return;
  const t = ac.currentTime + when;
  const osc = ac.createOscillator();
  const g = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(gain, t + 0.01);
  g.gain.exponentialRampToValueAtTime(0.001, t + dur);
  osc.connect(g);
  g.connect(ac.destination);
  osc.start(t);
  osc.stop(t + dur + 0.05);
}

export function playSound(name) {
  ensureAudio();
  if (!audio) return;
  if (name === 'blip') tone(660, 0.08, 'sine', 0.08);
  else if (name === 'chime') {
    tone(880, 0.16, 'sine', 0.1);
    tone(1318, 0.24, 'sine', 0.08, 0.09);
  } else if (name === 'pour') {
    tone(220, 0.5, 'triangle', 0.06);
    tone(180, 0.5, 'triangle', 0.05, 0.2);
  } else if (name === 'purr') {
    tone(90, 0.4, 'sine', 0.09);
    tone(95, 0.4, 'sine', 0.07, 0.15);
  } else if (name === 'fanfare') {
    [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.32, 'triangle', 0.1, i * 0.13));
  }
}

attachInput(canvas, world, playSound);

// ---- the loop: the clock runs unless a screenshot scene froze it ----
let last = performance.now();
function frame(now) {
  const dt = Math.min((now - last) / 1000, 0.05);
  last = now;
  if (!world.frozen) {
    world.time += dt;
    if (world.screen === 'won') world.beamAngle += dt * 0.45;
  }
  render(ctx, world);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

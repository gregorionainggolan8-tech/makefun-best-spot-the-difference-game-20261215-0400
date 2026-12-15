// Boot and main loop: scale the 1280x720 stage to the window, wire input to
// the rules, play sounds on events, and keep the best score between visits.

import { BEST_KEY, STAGE } from './config.js';
import { Input } from './input.js';
import { drawGame } from './render.js';
import { stageShot } from './shots.js';
import { SoundBank } from './sound.js';
import {
  SCREEN_CLEAR, SCREEN_OVER, SCREEN_PLAY, SCREEN_TITLE, SCREEN_WIN, TwinLakes,
} from './state.js';

const canvas = document.getElementById('game');
const status = document.getElementById('status');
const ctx = canvas.getContext('2d');

const game = new TwinLakes();
const sound = new SoundBank();
try {
  game.best = Number(localStorage.getItem(BEST_KEY)) || 0;
} catch {
  game.best = 0;
}

const params = new URLSearchParams(location.search);
const shotName = params.get('shot');
let shotTime = null;
if (shotName) {
  const staged = stageShot(shotName, game);
  shotTime = staged.time;
}

// The canvas fills the window; the 1280x720 stage is letterboxed inside it
// with this transform, and pointer coordinates run through its inverse.
const viewTransform = { scale: 1, offsetX: 0, offsetY: 0 };
function resize() {
  canvas.width = Math.round(window.innerWidth * window.devicePixelRatio);
  canvas.height = Math.round(window.innerHeight * window.devicePixelRatio);
  viewTransform.scale = Math.min(canvas.width / STAGE.width, canvas.height / STAGE.height);
  viewTransform.offsetX = (canvas.width - STAGE.width * viewTransform.scale) / 2;
  viewTransform.offsetY = (canvas.height - STAGE.height * viewTransform.scale) / 2;
}
window.addEventListener('resize', resize);
resize();

function toStage(event) {
  const rect = canvas.getBoundingClientRect();
  const px = ((event.clientX - rect.left) / rect.width) * canvas.width;
  const py = ((event.clientY - rect.top) / rect.height) * canvas.height;
  return {
    x: (px - viewTransform.offsetX) / viewTransform.scale,
    y: (py - viewTransform.offsetY) / viewTransform.scale,
  };
}

const input = new Input(canvas, toStage);
if (shotName && game.cursor) input.cursor = game.cursor;

function saveBest() {
  try {
    localStorage.setItem(BEST_KEY, String(game.best));
  } catch {
    // storage may be unavailable; the game plays on without it
  }
}

function announce() {
  status.textContent = `${game.scene.name}. ${game.remaining} differences left. Score ${game.score}. ${game.message}`;
}

function advance() {
  if (game.screen === SCREEN_TITLE) {
    game.startRun();
    sound.click();
  } else if (game.screen === SCREEN_CLEAR) {
    game.nextScene();
    sound.click();
  } else if (game.screen === SCREEN_OVER) {
    game.retryScene();
    sound.click();
  } else if (game.screen === SCREEN_WIN) {
    game.startRun();
    sound.click();
  }
  announce();
}

input.onAnyPress = () => {
  sound.ensure();
  if (game.screen !== SCREEN_PLAY) advance();
};

input.onMark = (x, y, panel) => {
  sound.ensure();
  if (game.screen !== SCREEN_PLAY) {
    advance();
    return;
  }
  const before = game.screen;
  const result = game.mark(x, y, panel);
  if (result === 'found') {
    sound.found(game.combo);
    if (game.screen === SCREEN_CLEAR || game.screen === SCREEN_WIN) {
      sound.clear();
      saveBest();
    }
  } else if (result === 'wrong') {
    sound.wrong();
    if (before === SCREEN_PLAY && game.screen === SCREEN_OVER) sound.over();
  }
  announce();
};

input.onButton = (id) => {
  sound.ensure();
  if (id === 'hint') {
    if (game.useHint()) sound.hint();
  } else if (id === 'restart') {
    if (game.screen === SCREEN_PLAY || game.screen === SCREEN_OVER) game.retryScene();
    else game.startRun();
    sound.click();
  } else if (id === 'sound') {
    sound.muted = !sound.muted;
    if (!sound.muted) sound.click();
  } else if (id.startsWith('scene-')) {
    const index = Number(id.slice(6)) - 1;
    if (game.startScene(index)) sound.click();
  }
  announce();
};

let last = performance.now();
let elapsed = 0;
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  if (shotTime === null) {
    elapsed += dt;
    input.step(dt);
    const before = game.screen;
    game.tick(dt);
    if (before === SCREEN_PLAY && game.screen === SCREEN_OVER) {
      sound.over();
      announce();
    }
  }
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = '#0e1620';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.setTransform(viewTransform.scale, 0, 0, viewTransform.scale,
    viewTransform.offsetX, viewTransform.offsetY);
  drawGame(ctx, game, {
    time: shotTime ?? elapsed,
    cursor: input.cursor,
    hoverButton: input.hoverButton,
    muted: sound.muted,
  });
  requestAnimationFrame(frame);
}
announce();
requestAnimationFrame(frame);

// Mouse and keyboard. The reticle lives in scene coordinates and is mirrored
// onto both panels, so a player can compare the exact same spot in each twin.

import { PANELS, SCENE } from './config.js';
import { BUTTONS } from './render.js';

export class Input {
  constructor(canvas, toStage) {
    this.canvas = canvas;
    this.toStage = toStage;
    this.cursor = { panel: 0, x: SCENE.width / 2, y: SCENE.height / 2, visible: false };
    this.hoverButton = null;
    this.keys = new Set();
    this.onMark = null;
    this.onButton = null;
    this.onAnyPress = null;

    canvas.addEventListener('pointermove', (event) => {
      const point = this.toStage(event);
      this.updateHover(point);
    });
    canvas.addEventListener('pointerdown', (event) => {
      const point = this.toStage(event);
      this.updateHover(point);
      if (this.hoverButton) {
        this.onButton?.(this.hoverButton);
        return;
      }
      const hit = panelAt(point);
      if (hit) {
        this.cursor = { ...hit, visible: true };
        this.onMark?.(hit.x, hit.y, hit.panel);
      } else {
        this.onAnyPress?.();
      }
    });
    window.addEventListener('keydown', (event) => {
      const key = event.key.toLowerCase();
      if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(key)) event.preventDefault();
      this.keys.add(key);
      if (key === 'enter' || key === ' ') {
        if (this.cursor.visible) this.onMark?.(this.cursor.x, this.cursor.y, this.cursor.panel);
        else this.onAnyPress?.();
      } else if (key === 'h') this.onButton?.('hint');
      else if (key === 'r') this.onButton?.('restart');
      else if (key === 'm') this.onButton?.('sound');
      else if (key === 'tab') {
        event.preventDefault();
        this.cursor.panel = 1 - this.cursor.panel;
        this.cursor.visible = true;
      } else if (['1', '2', '3', '4'].includes(key)) this.onButton?.(`scene-${key}`);
    });
    window.addEventListener('keyup', (event) => this.keys.delete(event.key.toLowerCase()));
  }

  updateHover(point) {
    this.hoverButton = null;
    for (const button of BUTTONS) {
      if (point.x >= button.x && point.x <= button.x + button.width
        && point.y >= button.y && point.y <= button.y + button.height) {
        this.hoverButton = button.id;
      }
    }
    const hit = panelAt(point);
    if (hit) this.cursor = { ...hit, visible: true };
    this.canvas.style.cursor = this.hoverButton ? 'pointer' : hit ? 'crosshair' : 'default';
  }

  /** Keyboard reticle movement, called once per frame. */
  step(dt) {
    const speed = 340;
    let dx = 0;
    let dy = 0;
    if (this.keys.has('arrowleft') || this.keys.has('a')) dx -= 1;
    if (this.keys.has('arrowright') || this.keys.has('d')) dx += 1;
    if (this.keys.has('arrowup') || this.keys.has('w')) dy -= 1;
    if (this.keys.has('arrowdown') || this.keys.has('s')) dy += 1;
    if (dx === 0 && dy === 0) return;
    this.cursor.visible = true;
    this.cursor.x = clamp(this.cursor.x + dx * speed * dt, 0, SCENE.width);
    this.cursor.y = clamp(this.cursor.y + dy * speed * dt, 0, SCENE.height);
  }
}

function clamp(value, low, high) {
  return Math.min(high, Math.max(low, value));
}

export function panelAt(point) {
  for (let panel = 0; panel < PANELS.length; panel += 1) {
    const rect = PANELS[panel];
    if (point.x >= rect.x && point.x <= rect.x + rect.width
      && point.y >= rect.y && point.y <= rect.y + rect.height) {
      return { panel, x: point.x - rect.x, y: point.y - rect.y };
    }
  }
  return null;
}

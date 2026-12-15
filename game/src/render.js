// Everything on screen: the framed twin pictures, markers, the remaining
// counter, timer, score, buttons and the title / clear / over overlays.

import { DISPLAY_FONT, FONT, INK, PANELS, SCENE, STAGE } from './config.js';
import { SCENES } from './scenes.js';
import { SCREEN_CLEAR, SCREEN_OVER, SCREEN_PLAY, SCREEN_TITLE, SCREEN_WIN } from './state.js';

export const BUTTONS = [
  { id: 'hint', label: 'Hint (H)', x: 872, y: 626, width: 118, height: 46 },
  { id: 'restart', label: 'Restart (R)', x: 1002, y: 626, width: 128, height: 46 },
  { id: 'sound', label: 'Sound (M)', x: 1142, y: 626, width: 118, height: 46 },
];

function roundRect(ctx, x, y, width, height, radius) {
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + width, y, x + width, y + height, radius);
  ctx.arcTo(x + width, y + height, x, y + height, radius);
  ctx.arcTo(x, y + height, x, y, radius);
  ctx.arcTo(x, y, x + width, y, radius);
  ctx.closePath();
}

function chip(ctx, x, y, width, height) {
  ctx.fillStyle = INK.chip;
  roundRect(ctx, x, y, width, height, 14);
  ctx.fill();
  ctx.strokeStyle = INK.chipEdge;
  ctx.lineWidth = 1.5;
  ctx.stroke();
}

function text(ctx, value, x, y, size, colour, align = 'left', font = FONT, weight = '600') {
  ctx.fillStyle = colour;
  ctx.font = `${weight} ${size}px ${font}`;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillText(value, x, y);
}

function formatTime(seconds) {
  const whole = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, '0')}`;
}

function drawBackdrop(ctx) {
  const grad = ctx.createLinearGradient(0, 0, 0, STAGE.height);
  grad.addColorStop(0, '#22384a');
  grad.addColorStop(0.55, INK.backdrop);
  grad.addColorStop(1, INK.backdropDeep);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, STAGE.width, STAGE.height);
  // faint twin-moon watermark
  ctx.strokeStyle = 'rgba(243,229,195,0.07)';
  ctx.lineWidth = 26;
  ctx.beginPath(); ctx.arc(120, 660, 150, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.arc(1180, 60, 130, 0, Math.PI * 2); ctx.stroke();
}

function drawPanel(ctx, game, panelIndex, time) {
  const panel = PANELS[panelIndex];
  ctx.save();
  ctx.shadowColor = INK.panelShadow;
  ctx.shadowBlur = 22;
  ctx.shadowOffsetY = 8;
  ctx.fillStyle = INK.frame;
  roundRect(ctx, panel.x - 9, panel.y - 9, panel.width + 18, panel.height + 18, 16);
  ctx.fill();
  ctx.restore();
  ctx.strokeStyle = INK.frameEdge;
  ctx.lineWidth = 2;
  roundRect(ctx, panel.x - 9, panel.y - 9, panel.width + 18, panel.height + 18, 16);
  ctx.stroke();
  ctx.save();
  roundRect(ctx, panel.x, panel.y, panel.width, panel.height, 8);
  ctx.clip();
  ctx.translate(panel.x, panel.y);
  const changed = panelIndex === 1
    ? new Set(game.scene.differences.map((diff) => diff.id))
    : new Set();
  game.scene.paint(ctx, (id) => changed.has(id), time);
  drawMarkers(ctx, game, panelIndex, time);
  ctx.restore();
  chip(ctx, panel.x + 10, panel.y + 10, panelIndex === 0 ? 104 : 62, 28);
  text(ctx, panelIndex === 0 ? 'ORIGINAL' : 'TWIN', panel.x + 22, panel.y + 25, 14, INK.text, 'left', FONT, '800');
}

function ring(ctx, x, y, radius, colour, width, dashed = false) {
  ctx.strokeStyle = colour;
  ctx.lineWidth = width;
  ctx.setLineDash(dashed ? [7, 6] : []);
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);
}

function drawMarkers(ctx, game, panelIndex, time) {
  for (const diff of game.scene.differences) {
    if (!game.found.has(diff.id)) continue;
    const radius = Math.max(21, diff.r * 0.66);
    ring(ctx, diff.x, diff.y, radius + 3, 'rgba(255,255,255,0.9)', 5);
    ring(ctx, diff.x, diff.y, radius, INK.found, 4.5);
    // a small tick at the top of the ring
    ctx.strokeStyle = INK.found;
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(diff.x - 7, diff.y - radius - 1);
    ctx.lineTo(diff.x - 2, diff.y - radius + 5);
    ctx.lineTo(diff.x + 8, diff.y - radius - 7);
    ctx.stroke();
    if (diff.id === game.lastFoundId && game.lastFoundAge < 0.8) {
      const t = game.lastFoundAge / 0.8;
      ring(ctx, diff.x, diff.y, radius + t * 34, `rgba(55,224,139,${(1 - t).toFixed(2)})`, 4);
    }
  }
  if (game.hintId) {
    const diff = game.scene.differences.find((d) => d.id === game.hintId);
    if (diff) {
      const pulse = 1 + Math.sin(time * 6) * 0.14;
      ring(ctx, diff.x, diff.y, Math.max(30, diff.r) * pulse, INK.hint, 5, true);
      ring(ctx, diff.x, diff.y, Math.max(30, diff.r) * pulse + 9, 'rgba(255,228,94,0.4)', 3, true);
    }
  }
  for (const mark of game.wrongMarks) {
    if (mark.panel !== panelIndex) continue;
    const alpha = Math.max(0, 1 - mark.age / 0.9);
    ctx.strokeStyle = `rgba(255,90,90,${alpha.toFixed(2)})`;
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    const s = 15;
    ctx.beginPath();
    ctx.moveTo(mark.x - s, mark.y - s); ctx.lineTo(mark.x + s, mark.y + s);
    ctx.moveTo(mark.x + s, mark.y - s); ctx.lineTo(mark.x - s, mark.y + s);
    ctx.stroke();
  }
}

function drawReticle(ctx, view) {
  if (!view.cursor || !view.cursor.visible) return;
  PANELS.forEach((panel, index) => {
    const x = panel.x + view.cursor.x;
    const y = panel.y + view.cursor.y;
    const active = index === view.cursor.panel;
    ring(ctx, x, y, 24, active ? 'rgba(255,255,255,0.95)' : 'rgba(255,255,255,0.45)', active ? 2.6 : 2, !active);
    ctx.strokeStyle = active ? 'rgba(255,184,77,0.95)' : 'rgba(255,184,77,0.4)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x - 32, y); ctx.lineTo(x - 12, y);
    ctx.moveTo(x + 12, y); ctx.lineTo(x + 32, y);
    ctx.moveTo(x, y - 32); ctx.lineTo(x, y - 12);
    ctx.moveTo(x, y + 12); ctx.lineTo(x, y + 32);
    ctx.stroke();
    discAt(ctx, x, y, 2.6, active ? '#ffb84d' : 'rgba(255,184,77,0.5)');
  });
}

function discAt(ctx, x, y, radius, colour) {
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fill();
}

function drawHeader(ctx, game) {
  text(ctx, 'TWIN LAKES', 30, 34, 30, INK.text, 'left', DISPLAY_FONT, '700');
  text(ctx, 'spot the difference', 32, 64, 16, INK.accent, 'left', FONT, '700');
  text(ctx, game.scene.name, 30, 92, 17, INK.muted);
  // the remaining counter — the heart of the game, kept huge
  chip(ctx, 452, 14, 376, 84);
  const left = game.remaining;
  text(ctx, String(left), 560, 56, 62, left === 0 ? INK.found : INK.accent, 'center', DISPLAY_FONT, '700');
  text(ctx, left === 1 ? 'DIFFERENCE' : 'DIFFERENCES', 676, 40, 21, INK.text, 'left', FONT, '800');
  text(ctx, 'LEFT TO FIND', 676, 68, 17, INK.muted, 'left', FONT, '700');
  // found dots
  const total = game.scene.differences.length;
  const dotGap = 21;
  const startX = 640 - ((total - 1) * dotGap) / 2;
  for (let i = 0; i < total; i += 1) {
    discAt(ctx, startX + i * dotGap, 104, 4.5, i < game.found.size ? INK.found : 'rgba(255,255,255,0.22)');
  }
  // timer + score
  chip(ctx, 856, 14, 186, 84);
  const urgent = game.timeLeft <= 30 && game.screen === SCREEN_PLAY;
  text(ctx, formatTime(game.timeLeft), 949, 44, 38, urgent ? INK.wrong : INK.text, 'center', FONT, '800');
  const fraction = Math.max(0, game.timeLeft / game.scene.seconds);
  ctx.fillStyle = 'rgba(255,255,255,0.16)';
  roundRect(ctx, 876, 72, 146, 10, 5);
  ctx.fill();
  ctx.fillStyle = urgent ? INK.wrong : INK.accent;
  if (fraction > 0) {
    roundRect(ctx, 876, 72, Math.max(10, 146 * fraction), 10, 5);
    ctx.fill();
  }
  chip(ctx, 1058, 14, 194, 84);
  text(ctx, 'SCORE', 1155, 32, 15, INK.muted, 'center', FONT, '700');
  text(ctx, game.score.toLocaleString('en-US'), 1155, 66, 36, INK.text, 'center', FONT, '800');
}

function drawFooter(ctx, game, view) {
  const message = game.messageAge < 6 ? game.message : game.scene.subtitle;
  text(ctx, message, 30, 642, 19, INK.text);
  text(ctx, 'Click either picture where they differ · arrows/WASD move the twin reticle · Enter marks · H hint',
    30, 676, 15.5, INK.muted);
  text(ctx, `Hints left: ${'●'.repeat(game.hintsLeft)}${'○'.repeat(3 - game.hintsLeft)}   Mistakes: ${game.mistakes}`,
    30, 702, 15.5, INK.muted);
  for (const button of BUTTONS) {
    const hover = view.hoverButton === button.id;
    const disabled = button.id === 'hint' && game.hintsLeft <= 0;
    ctx.fillStyle = hover && !disabled ? '#2c4a63' : INK.chip;
    roundRect(ctx, button.x, button.y, button.width, button.height, 12);
    ctx.fill();
    ctx.strokeStyle = hover && !disabled ? INK.accent : INK.chipEdge;
    ctx.lineWidth = 1.6;
    ctx.stroke();
    const label = button.id === 'sound' && view.muted ? 'Muted (M)' : button.label;
    text(ctx, label, button.x + button.width / 2, button.y + button.height / 2 + 1, 17,
      disabled ? 'rgba(185,196,201,0.45)' : INK.text, 'center', FONT, '700');
  }
}

function overlayCard(ctx, title, lines, prompt, accent = INK.accent) {
  ctx.fillStyle = 'rgba(8,16,24,0.62)';
  ctx.fillRect(0, 0, STAGE.width, STAGE.height);
  chip(ctx, 340, 196, 600, 330);
  text(ctx, title, 640, 262, 46, accent, 'center', DISPLAY_FONT, '700');
  lines.forEach((line, i) => {
    text(ctx, line, 640, 322 + i * 34, 20, INK.text, 'center');
  });
  text(ctx, prompt, 640, 482, 21, INK.accent, 'center', FONT, '800');
}

function drawOverlay(ctx, game) {
  if (game.screen === SCREEN_TITLE) {
    ctx.fillStyle = 'rgba(8,16,24,0.55)';
    ctx.fillRect(0, 0, STAGE.width, STAGE.height);
    chip(ctx, 290, 128, 700, 464);
    text(ctx, 'TWIN LAKES', 640, 204, 64, INK.text, 'center', DISPLAY_FONT, '700');
    text(ctx, 'spot the difference', 640, 250, 24, INK.accent, 'center', FONT, '800');
    const lines = [
      'A lakeside village, painted twice — almost.',
      'Four scenes from dawn pier to lantern night.',
      'Click either picture where the twins disagree.',
      'Quick finds build a combo. Wrong clicks cost 5 seconds.',
      'Three hints per scene, if the light allows.',
    ];
    lines.forEach((line, i) => text(ctx, line, 640, 308 + i * 34, 20, INK.text, 'center'));
    text(ctx, 'Click or press Enter to begin Scene 1', 640, 516, 23, INK.accent, 'center', FONT, '800');
    if (game.best > 0) text(ctx, `Best score: ${game.best.toLocaleString('en-US')}`, 640, 554, 17, INK.muted, 'center');
  } else if (game.screen === SCREEN_CLEAR) {
    overlayCard(ctx, 'Scene clear!', [
      `Every difference in ${game.scene.name.split('· ')[1]} found.`,
      `Time bonus +${game.timeBonus ?? 0} · Mistakes ${game.mistakes}`,
      `Score ${game.score.toLocaleString('en-US')}`,
      `Next: ${SCENES[game.sceneIndex + 1].name}`,
    ], 'Click or press Enter for the next scene', INK.found);
  } else if (game.screen === SCREEN_OVER) {
    overlayCard(ctx, 'The light faded', [
      `${game.remaining} difference${game.remaining === 1 ? '' : 's'} still hiding in`,
      `${game.scene.name}.`,
      `Score ${game.score.toLocaleString('en-US')}`,
    ], 'Click or press Enter to try this scene again', INK.wrong);
  } else if (game.screen === SCREEN_WIN) {
    overlayCard(ctx, 'Village restored!', [
      `All ${game.totalDifferences} differences across four scenes found.`,
      `Final score ${game.score.toLocaleString('en-US')} · Best ${game.best.toLocaleString('en-US')}`,
      'The twins agree at last — dawn to lantern night.',
    ], 'Click or press Enter to play again', INK.found);
  }
}

export function drawGame(ctx, game, view) {
  drawBackdrop(ctx);
  drawPanel(ctx, game, 0, view.time);
  drawPanel(ctx, game, 1, view.time);
  if (game.screen === SCREEN_PLAY) drawReticle(ctx, view);
  drawHeader(ctx, game);
  drawFooter(ctx, game, view);
  if (game.screen !== SCREEN_PLAY) drawOverlay(ctx, game);
}

export { SCENE };

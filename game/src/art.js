// Drawing primitives shared by every scene: sky washes, hills, water,
// houses, boats, trees, people and the small clutter that hides differences.
// All art is original and drawn in code — no image files anywhere.

import { scatter } from './random.js';

export function verticalWash(ctx, x, y, width, height, stops) {
  const grad = ctx.createLinearGradient(x, y, x, y + height);
  for (const [at, colour] of stops) grad.addColorStop(at, colour);
  ctx.fillStyle = grad;
  ctx.fillRect(x, y, width, height);
}

export function disc(ctx, x, y, radius, colour) {
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fill();
}

export function glowDisc(ctx, x, y, radius, core, halo) {
  const grad = ctx.createRadialGradient(x, y, radius * 0.2, x, y, radius * 2.6);
  grad.addColorStop(0, halo);
  grad.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(x, y, radius * 2.6, 0, Math.PI * 2);
  ctx.fill();
  disc(ctx, x, y, radius, core);
}

export function cloud(ctx, x, y, scale, colour) {
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.ellipse(x, y, 46 * scale, 15 * scale, 0, 0, Math.PI * 2);
  ctx.ellipse(x - 30 * scale, y + 5 * scale, 30 * scale, 11 * scale, 0, 0, Math.PI * 2);
  ctx.ellipse(x + 32 * scale, y + 6 * scale, 32 * scale, 12 * scale, 0, 0, Math.PI * 2);
  ctx.ellipse(x + 2 * scale, y - 10 * scale, 30 * scale, 14 * scale, 0, 0, Math.PI * 2);
  ctx.fill();
}

export function ridge(ctx, points, colour) {
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i += 1) ctx.lineTo(points[i][0], points[i][1]);
  ctx.lineTo(points[points.length - 1][0], 480);
  ctx.lineTo(points[0][0], 480);
  ctx.closePath();
  ctx.fill();
}

export function pineTree(ctx, x, y, height, dark, light) {
  ctx.fillStyle = '#5b4030';
  ctx.fillRect(x - 3, y - height * 0.18, 6, height * 0.18);
  const tiers = 4;
  for (let i = 0; i < tiers; i += 1) {
    const w = height * (0.42 - i * 0.075);
    const baseY = y - height * 0.14 - i * height * 0.2;
    ctx.fillStyle = i % 2 === 0 ? dark : light;
    ctx.beginPath();
    ctx.moveTo(x - w / 2, baseY);
    ctx.lineTo(x + w / 2, baseY);
    ctx.lineTo(x, baseY - height * 0.3);
    ctx.closePath();
    ctx.fill();
  }
}

export function roundTree(ctx, x, y, radius, dark, light, fruitColour, fruitCount, seed) {
  ctx.fillStyle = '#63452e';
  ctx.beginPath();
  ctx.moveTo(x - 5, y);
  ctx.quadraticCurveTo(x - 2, y - radius * 0.9, x - radius * 0.35, y - radius * 1.25);
  ctx.lineTo(x - radius * 0.12, y - radius * 1.3);
  ctx.quadraticCurveTo(x, y - radius * 0.8, x + radius * 0.3, y - radius * 1.2);
  ctx.lineTo(x + radius * 0.48, y - radius * 1.05);
  ctx.quadraticCurveTo(x + 4, y - radius * 0.6, x + 6, y);
  ctx.closePath();
  ctx.fill();
  const blobs = [
    [0, -1.55, 0.78], [-0.62, -1.25, 0.55], [0.62, -1.28, 0.58],
    [-0.3, -1.85, 0.5], [0.34, -1.88, 0.52],
  ];
  blobs.forEach(([dx, dy, r], i) => {
    disc(ctx, x + dx * radius, y + dy * radius, r * radius, i % 2 ? light : dark);
  });
  if (fruitColour && fruitCount > 0) {
    for (const p of scatter(seed, fruitCount, x - radius * 0.85, y - radius * 2.15, radius * 1.7, radius * 1.25)) {
      disc(ctx, p.x, p.y, 3.4, fruitColour);
      disc(ctx, p.x - 1, p.y - 1, 1.2, 'rgba(255,255,255,0.65)');
    }
  }
}

/** A stilt house with a steep saddle roof, in the lakeside-village style. */
export function stiltHouse(ctx, x, y, w, h, wall, roof, litWindows, seed) {
  // stilts
  ctx.strokeStyle = 'rgba(60,42,28,0.9)';
  ctx.lineWidth = 4;
  for (const fx of [0.12, 0.5, 0.88]) {
    ctx.beginPath();
    ctx.moveTo(x + w * fx, y);
    ctx.lineTo(x + w * fx - 3, y + h * 0.34);
    ctx.stroke();
  }
  // walls
  ctx.fillStyle = wall;
  ctx.fillRect(x, y - h * 0.62, w, h * 0.62);
  ctx.fillStyle = 'rgba(0,0,0,0.14)';
  for (let i = 1; i < 5; i += 1) ctx.fillRect(x, y - h * 0.62 + (h * 0.62 * i) / 5, w, 1.6);
  // saddle roof: two sweeping horns
  ctx.fillStyle = roof;
  ctx.beginPath();
  ctx.moveTo(x - w * 0.1, y - h * 0.94);
  ctx.quadraticCurveTo(x + w * 0.5, y - h * 0.56, x + w * 1.1, y - h * 0.94);
  ctx.quadraticCurveTo(x + w * 0.5, y - h * 0.76, x - w * 0.1, y - h * 0.94);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(0,0,0,0.22)';
  ctx.lineWidth = 1.4;
  for (let i = 1; i < 6; i += 1) {
    const t = i / 6;
    ctx.beginPath();
    ctx.moveTo(x - w * 0.1 + w * 1.2 * t, y - h * 0.94 + Math.sin(t * Math.PI) * h * 0.26);
    ctx.lineTo(x + w * t, y - h * 0.6);
    ctx.stroke();
  }
  // door + windows
  ctx.fillStyle = '#4a3220';
  ctx.fillRect(x + w * 0.42, y - h * 0.44, w * 0.17, h * 0.44);
  const rand = scatter(seed, 2, 0, 0, 1, 1);
  [0.14, 0.72].forEach((fx, i) => {
    const lit = litWindows.includes(i);
    ctx.fillStyle = lit ? '#ffd873' : '#2c3e4a';
    ctx.fillRect(x + w * fx, y - h * 0.5, w * 0.15, h * 0.2);
    ctx.strokeStyle = '#4a3220';
    ctx.lineWidth = 2;
    ctx.strokeRect(x + w * fx, y - h * 0.5, w * 0.15, h * 0.2);
    ctx.beginPath();
    ctx.moveTo(x + w * (fx + 0.075), y - h * 0.5);
    ctx.lineTo(x + w * (fx + 0.075), y - h * 0.3);
    ctx.stroke();
    void rand;
  });
}

export function boat(ctx, x, y, w, hull, cabin, flagColour) {
  // hull
  ctx.fillStyle = hull;
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x + w, y);
  ctx.lineTo(x + w * 0.88, y + w * 0.13);
  ctx.lineTo(x + w * 0.14, y + w * 0.13);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.85)';
  ctx.fillRect(x + w * 0.02, y + 2, w * 0.96, 3);
  // cabin with windows
  ctx.fillStyle = cabin;
  ctx.fillRect(x + w * 0.2, y - w * 0.17, w * 0.52, w * 0.17);
  ctx.fillStyle = '#33566b';
  for (let i = 0; i < 4; i += 1) {
    ctx.fillRect(x + w * (0.24 + i * 0.12), y - w * 0.135, w * 0.085, w * 0.085);
  }
  ctx.fillStyle = '#7a4a2b';
  ctx.fillRect(x + w * 0.17, y - w * 0.2, w * 0.58, w * 0.035);
  // mast + flag
  ctx.strokeStyle = '#4a3220';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x + w * 0.82, y);
  ctx.lineTo(x + w * 0.82, y - w * 0.34);
  ctx.stroke();
  if (flagColour) {
    ctx.fillStyle = flagColour;
    ctx.beginPath();
    ctx.moveTo(x + w * 0.82, y - w * 0.34);
    ctx.lineTo(x + w * 0.98, y - w * 0.29);
    ctx.lineTo(x + w * 0.82, y - w * 0.24);
    ctx.closePath();
    ctx.fill();
  }
  // wake
  ctx.strokeStyle = 'rgba(255,255,255,0.5)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 3; i += 1) {
    ctx.beginPath();
    ctx.ellipse(x + w * 0.5, y + w * 0.16 + i * 5, w * (0.34 + i * 0.09), 3.4, 0, 0.15, Math.PI - 0.15);
    ctx.stroke();
  }
}

export function person(ctx, x, y, height, shirt, skin, hatColour) {
  const headR = height * 0.11;
  ctx.strokeStyle = '#33404d';
  ctx.lineWidth = height * 0.09;
  ctx.lineCap = 'round';
  ctx.beginPath(); // legs
  ctx.moveTo(x, y - height * 0.42);
  ctx.lineTo(x - height * 0.11, y);
  ctx.moveTo(x, y - height * 0.42);
  ctx.lineTo(x + height * 0.12, y);
  ctx.stroke();
  ctx.fillStyle = shirt; // torso
  ctx.beginPath();
  ctx.moveTo(x - height * 0.14, y - height * 0.4);
  ctx.lineTo(x + height * 0.14, y - height * 0.4);
  ctx.lineTo(x + height * 0.11, y - height * 0.78);
  ctx.lineTo(x - height * 0.11, y - height * 0.78);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = skin; // arms
  ctx.lineWidth = height * 0.07;
  ctx.beginPath();
  ctx.moveTo(x - height * 0.11, y - height * 0.74);
  ctx.lineTo(x - height * 0.24, y - height * 0.48);
  ctx.moveTo(x + height * 0.11, y - height * 0.74);
  ctx.lineTo(x + height * 0.25, y - height * 0.52);
  ctx.stroke();
  disc(ctx, x, y - height * 0.88, headR, skin);
  if (hatColour) {
    ctx.fillStyle = hatColour;
    ctx.beginPath();
    ctx.ellipse(x, y - height * 0.94, headR * 1.9, headR * 0.55, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(x, y - height * 0.94, headR * 1.05, Math.PI, 0);
    ctx.fill();
  }
}

export function lantern(ctx, x, y, size, body, glowAlpha) {
  if (glowAlpha > 0) {
    const grad = ctx.createRadialGradient(x, y, 2, x, y, size * 3.2);
    grad.addColorStop(0, `rgba(255,190,90,${glowAlpha})`);
    grad.addColorStop(1, 'rgba(255,190,90,0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(x, y, size * 3.2, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = body;
  ctx.beginPath();
  ctx.ellipse(x, y, size * 0.72, size, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(120,50,20,0.55)';
  ctx.lineWidth = 1.2;
  for (const t of [-0.45, 0, 0.45]) {
    ctx.beginPath();
    ctx.ellipse(x, y, Math.abs(size * 0.72 * Math.cos(t * 1.9)) + 1, size, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.fillStyle = '#8a5a2b';
  ctx.fillRect(x - size * 0.34, y - size - 3, size * 0.68, 4);
  ctx.fillRect(x - size * 0.34, y + size - 1, size * 0.68, 4);
  ctx.strokeStyle = '#c0392b';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x, y + size + 3);
  ctx.lineTo(x, y + size + 11);
  ctx.stroke();
}

export function bird(ctx, x, y, size, colour) {
  ctx.strokeStyle = colour;
  ctx.lineWidth = 2.2;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - size, y);
  ctx.quadraticCurveTo(x - size * 0.45, y - size * 0.62, x, y);
  ctx.quadraticCurveTo(x + size * 0.45, y - size * 0.62, x + size, y);
  ctx.stroke();
}

export function crate(ctx, x, y, size, wood) {
  ctx.fillStyle = wood;
  ctx.fillRect(x, y - size, size, size);
  ctx.strokeStyle = 'rgba(70,45,25,0.8)';
  ctx.lineWidth = 2;
  ctx.strokeRect(x + 1, y - size + 1, size - 2, size - 2);
  ctx.beginPath();
  ctx.moveTo(x, y - size);
  ctx.lineTo(x + size, y);
  ctx.moveTo(x + size, y - size);
  ctx.lineTo(x, y);
  ctx.stroke();
}

export function flowerPatch(ctx, seed, x, y, width, height, colours, count) {
  for (const p of scatter(seed, count, x, y, width, height)) {
    const colour = colours[Math.floor(p.r * colours.length) % colours.length];
    disc(ctx, p.x, p.y, 2.6, colour);
    disc(ctx, p.x, p.y, 1, '#fff6d8');
  }
}

export function ripples(ctx, seed, x, y, width, height, colour, count) {
  ctx.strokeStyle = colour;
  ctx.lineWidth = 1.6;
  for (const p of scatter(seed, count, x, y, width, height)) {
    const len = 10 + p.r * 26;
    ctx.beginPath();
    ctx.moveTo(p.x, p.y);
    ctx.lineTo(p.x + len, p.y);
    ctx.stroke();
  }
}

export function stars(ctx, seed, count, height) {
  for (const p of scatter(seed, count, 4, 4, 588, height)) {
    const tw = 0.35 + p.r * 0.65;
    ctx.fillStyle = `rgba(255,250,225,${tw.toFixed(2)})`;
    const s = p.r > 0.92 ? 2.2 : 1.3;
    ctx.fillRect(p.x, p.y, s, s);
  }
}

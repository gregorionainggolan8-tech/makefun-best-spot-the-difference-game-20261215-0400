// The four lakeside scenes. Each painter draws the same picture twice: once
// plain (left panel) and once with a set of named changes applied (right
// panel). A difference is therefore never a coordinate trick — the pixels
// really change — and its label says what changed, for the win summary.

import {
  bird, boat, cloud, crate, disc, flowerPatch, glowDisc, lantern, person,
  pineTree, ridge, ripples, roundTree, stars, stiltHouse, verticalWash,
} from './art.js';
import { scatter } from './random.js';

function paintDawnPier(ctx, has) {
  verticalWash(ctx, 0, 0, 596, 258, [[0, '#6fa8cf'], [0.55, '#c9d9d8'], [1, '#f7c873']]);
  glowDisc(ctx, 452, 208, 30, '#fff3c4', 'rgba(255,190,90,0.55)');
  cloud(ctx, 110, 62, 1, 'rgba(255,244,224,0.92)');
  cloud(ctx, 300, 42, 0.72, 'rgba(255,244,224,0.8)');
  cloud(ctx, 520, 96, 0.62, 'rgba(255,238,214,0.85)');
  bird(ctx, 392, 74, 13, '#33566b');
  bird(ctx, 428, 58, 10, '#33566b');
  if (!has('bird')) bird(ctx, 472, 84, 12, '#33566b');
  bird(ctx, 356, 96, 9, '#33566b');
  ridge(ctx, [[0, 196], [90, 128], [190, 178], [300, 118], [420, 184], [520, 140], [596, 190]], '#5d7f8c');
  ridge(ctx, [[0, 238], [120, 178], [250, 226], [380, 172], [500, 228], [596, 200]], '#41685e');
  for (const p of scatter(11, 26, 10, 150, 576, 70)) pineTree(ctx, p.x, p.y + 62, 26 + p.r * 22, '#2e5245', '#3d6b57');
  verticalWash(ctx, 0, 252, 596, 220, [[0, '#e8b877'], [0.18, '#7fb5a8'], [1, '#2e6f73']]);
  // sun path on the water
  for (const p of scatter(23, 34, 404, 262, 96, 170)) {
    ctx.fillStyle = `rgba(255,214,130,${(0.25 + p.r * 0.5).toFixed(2)})`;
    ctx.fillRect(p.x, p.y, 12 + p.r * 30, 2.6);
  }
  ripples(ctx, 31, 8, 268, 580, 190, 'rgba(255,255,255,0.28)', 46);
  // far shore houses
  stiltHouse(ctx, 356, 268, 74, 66, '#c8a06a', '#6e4a2f', [1], 5);
  stiltHouse(ctx, 508, 272, 66, 58, '#b98d5f', '#5d3f2a', [0], 6);
  // the ferry
  boat(ctx, 318, 322, 196, '#a03d2d', '#f2e3c2', has('flag') ? '#1f9e8f' : '#d93b3b');
  // near shore, left
  ridge(ctx, [[0, 330], [150, 306], [238, 348], [238, 472], [0, 472]], '#4a7a52');
  flowerPatch(ctx, 41, 6, 356, 200, 100, ['#ff8fab', '#ffd166', '#ffffff'], 42);
  stiltHouse(ctx, 30, 348, 132, 124, '#d9b078', '#7a4a2b', has('window') ? [] : [0], 7);
  roundTree(ctx, 196, 356, 44, '#2f6b3c', '#478a4e', has('fruit') ? '#9b5de5' : '#ff9f1c', 16, 53);
  // pier planks running to the ferry
  ctx.fillStyle = '#8a6544';
  ctx.beginPath();
  ctx.moveTo(96, 472); ctx.lineTo(210, 392); ctx.lineTo(330, 392); ctx.lineTo(392, 472);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(70,45,25,0.65)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 7; i += 1) {
    const y = 398 + i * 11;
    ctx.beginPath(); ctx.moveTo(196 - i * 14, y); ctx.lineTo(338 + i * 8, y); ctx.stroke();
  }
  for (const px of [214, 318]) {
    ctx.fillStyle = '#6e4f33';
    ctx.fillRect(px, 384, 8, 44);
  }
  crate(ctx, 128, 442, 40, '#b0824f');
  crate(ctx, 168, 442, 32, '#c1945e');
  if (!has('crate')) crate(ctx, 142, 404, 34, '#a87a48');
  // pier lantern on a post
  ctx.fillStyle = '#5d4030';
  ctx.fillRect(258, 356, 6, 58);
  if (!has('lantern')) lantern(ctx, 261, 340, 13, '#ffb84d', 0.35);
  person(ctx, 232, 430, 66, '#2a7f9e', '#c98a5e', has('hat') ? '#d93b3b' : '#ffd166');
  person(ctx, 292, 424, 58, '#c95d8f', '#a96f47', null);
  // foreground reeds
  ctx.strokeStyle = '#2e6b45';
  ctx.lineWidth = 3;
  for (const p of scatter(67, 30, 420, 430, 170, 30)) {
    ctx.beginPath();
    ctx.moveTo(p.x, 472);
    ctx.quadraticCurveTo(p.x + 4, p.y + 18, p.x + (p.r - 0.5) * 16, p.y);
    ctx.stroke();
  }
}

function stall(ctx, x, y, w, awningA, awningB, produce) {
  ctx.fillStyle = '#7a5233';
  ctx.fillRect(x + 6, y - 118, 7, 118);
  ctx.fillRect(x + w - 13, y - 118, 7, 118);
  // striped awning
  for (let i = 0; i < 6; i += 1) {
    ctx.fillStyle = i % 2 ? awningA : awningB;
    const sx = x - 8 + ((w + 16) / 6) * i;
    ctx.beginPath();
    ctx.moveTo(sx, y - 148);
    ctx.lineTo(sx + (w + 16) / 6, y - 148);
    ctx.lineTo(sx + (w + 16) / 6 - 4, y - 112);
    ctx.lineTo(sx - 4, y - 112);
    ctx.closePath(); ctx.fill();
  }
  ctx.fillStyle = 'rgba(0,0,0,0.18)';
  ctx.fillRect(x - 8, y - 116, w + 16, 5);
  // counter + produce piles
  ctx.fillStyle = '#96683e';
  ctx.fillRect(x, y - 56, w, 56);
  ctx.fillStyle = '#7a5233';
  ctx.fillRect(x, y - 62, w, 8);
  produce.forEach((colour, pile) => {
    const px = x + 22 + pile * ((w - 40) / Math.max(1, produce.length - 1 || 1));
    for (let row = 0; row < 3; row += 1) {
      for (let i = 0; i < 4 - row; i += 1) {
        disc(ctx, px - 18 + i * 12 + row * 6, y - 70 - row * 10, 6.4, colour);
      }
    }
    ctx.fillStyle = '#b0824f';
    ctx.fillRect(px - 26, y - 66, 52, 7);
  });
}

function paintMarket(ctx, has) {
  verticalWash(ctx, 0, 0, 596, 472, [[0, '#f6d9a8'], [0.5, '#f2c184'], [1, '#d99a5b']]);
  // backdrop buildings
  const walls = ['#e8b4a0', '#d9c08a', '#b5c4a8', '#e0a878'];
  walls.forEach((wall, i) => {
    const x = i * 152 - 10;
    ctx.fillStyle = wall;
    ctx.fillRect(x, 60 + (i % 2) * 22, 146, 250);
    ctx.fillStyle = '#8a5a3b';
    ctx.beginPath();
    ctx.moveTo(x - 6, 66 + (i % 2) * 22);
    ctx.lineTo(x + 73, 26 + (i % 2) * 22);
    ctx.lineTo(x + 152, 66 + (i % 2) * 22);
    ctx.closePath(); ctx.fill();
    for (let r = 0; r < 2; r += 1) {
      for (let c = 0; c < 3; c += 1) {
        ctx.fillStyle = (r + c + i) % 3 ? '#5d7a8c' : '#ffd873';
        ctx.fillRect(x + 18 + c * 44, 96 + (i % 2) * 22 + r * 58, 26, 36);
      }
    }
  });
  // bunting across the street
  const flagColours = ['#e4572e', '#f2c14e', '#2a9d8f', '#e76f9a', '#4361ee'];
  for (let s = 0; s < 2; s += 1) {
    ctx.strokeStyle = 'rgba(90,60,35,0.8)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-6, 44 + s * 34);
    ctx.quadraticCurveTo(298, 104 + s * 34, 602, 40 + s * 34);
    ctx.stroke();
    for (let i = 0; i < 13; i += 1) {
      const t = (i + 0.5) / 13;
      const fx = -6 + 608 * t;
      const fy = (1 - t) * (1 - t) * (44 + s * 34) + 2 * (1 - t) * t * (104 + s * 34) + t * t * (40 + s * 34);
      let colour = flagColours[(i + s * 2) % flagColours.length];
      if (has('bunting') && s === 0 && i === 8) colour = '#ffffff';
      ctx.fillStyle = colour;
      ctx.beginPath();
      ctx.moveTo(fx - 10, fy);
      ctx.lineTo(fx + 10, fy);
      ctx.lineTo(fx, fy + 20);
      ctx.closePath(); ctx.fill();
    }
  }
  // hanging lamps
  for (const lx of [70, 298, 526]) {
    ctx.strokeStyle = '#5d4030';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(lx, 96); ctx.lineTo(lx, 122); ctx.stroke();
    if (!(has('lamp') && lx === 526)) lantern(ctx, lx, 138, 12, '#ffcf6e', 0.3);
  }
  // cobbled ground
  verticalWash(ctx, 0, 372, 596, 100, [[0, '#b98a5e'], [1, '#96703f']]);
  for (const p of scatter(97, 70, 4, 380, 588, 86)) {
    ctx.strokeStyle = 'rgba(90,60,35,0.35)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.ellipse(p.x, p.y, 14 + p.r * 12, 5.5, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  stall(ctx, 18, 392, 168, '#e4572e', '#fff3d6', [has('oranges') ? '#8ac926' : '#ff9f1c', '#e63946', '#ffd166']);
  stall(ctx, 214, 392, 168, has('awning') ? '#4361ee' : '#2a9d8f', '#fff3d6', ['#9b5de5', '#f15bb5', '#fee440']);
  stall(ctx, 410, 392, 168, '#e76f9a', '#fff3d6', ['#43aa8b', '#f3722c', '#90be6d']);
  // painted sign on the first stall
  ctx.fillStyle = '#5d4030';
  ctx.fillRect(66, 196, 64, 44);
  ctx.strokeStyle = '#f3e5c3';
  ctx.lineWidth = 2;
  ctx.strokeRect(70, 200, 56, 36);
  ctx.fillStyle = '#ffd873';
  if (has('sign')) {
    ctx.beginPath(); // a star
    for (let i = 0; i < 10; i += 1) {
      const a = -Math.PI / 2 + (i * Math.PI) / 5;
      const r = i % 2 ? 6 : 14;
      const px = 98 + Math.cos(a) * r;
      const py = 218 + Math.sin(a) * r;
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.closePath(); ctx.fill();
  } else {
    ctx.beginPath(); // a fish
    ctx.ellipse(94, 218, 16, 8, 0, 0, Math.PI * 2);
    ctx.moveTo(108, 218); ctx.lineTo(120, 208); ctx.lineTo(120, 228);
    ctx.closePath(); ctx.fill();
    disc(ctx, 86, 216, 2, '#5d4030');
  }
  // clay jars by the third stall
  [[428, '#c96f4a'], [456, has('jar') ? '#2a9d8f' : '#b5522f'], [484, '#d98e5f']].forEach(([jx, colour]) => {
    ctx.fillStyle = colour;
    ctx.beginPath();
    ctx.ellipse(jx, 428, 13, 17, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(jx - 6, 404, 12, 8);
  });
  person(ctx, 202, 448, 72, has('shirt') ? '#4361ee' : '#e4572e', '#c98a5e', '#f2e3c2');
  person(ctx, 398, 452, 66, '#2a9d8f', '#8a5a3b', null);
  person(ctx, 104, 456, 54, '#f2c14e', '#c98a5e', null);
  crate(ctx, 330, 452, 36, '#b0824f');
  crate(ctx, 540, 448, 40, '#a87a48');
  // the market cat, asleep on a crate
  if (!has('cat')) {
    ctx.fillStyle = '#4a4a55';
    ctx.beginPath();
    ctx.ellipse(560, 402, 20, 10, 0, 0, Math.PI * 2);
    ctx.fill();
    disc(ctx, 578, 396, 8, '#4a4a55');
    ctx.beginPath();
    ctx.moveTo(572, 390); ctx.lineTo(574, 381); ctx.lineTo(579, 389);
    ctx.moveTo(580, 389); ctx.lineTo(585, 381); ctx.lineTo(586, 390);
    ctx.fill();
    ctx.strokeStyle = '#4a4a55';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(542, 404);
    ctx.quadraticCurveTo(530, 392, 538, 382);
    ctx.stroke();
    ctx.strokeStyle = '#f3e5c3';
    ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(574, 397); ctx.lineTo(580, 397); ctx.stroke();
  }
}

function paintGardens(ctx, has) {
  verticalWash(ctx, 0, 0, 596, 220, [[0, '#8ec9e8'], [1, '#dff2e4']]);
  glowDisc(ctx, 84, 66, 26, '#fff7cf', 'rgba(255,220,120,0.5)');
  cloud(ctx, 250, 56, 0.9, 'rgba(255,255,255,0.95)');
  cloud(ctx, 470, 84, 0.7, 'rgba(255,255,255,0.9)');
  if (!has('cloud')) cloud(ctx, 372, 128, 0.5, 'rgba(255,255,255,0.85)');
  bird(ctx, 170, 110, 11, '#33566b');
  bird(ctx, 206, 92, 9, '#33566b');
  // kite
  ctx.strokeStyle = 'rgba(60,60,60,0.7)';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(452, 300);
  ctx.quadraticCurveTo(500, 210, 528, 118);
  ctx.stroke();
  ctx.fillStyle = has('kite') ? '#4361ee' : '#e63946';
  ctx.beginPath();
  ctx.moveTo(528, 84); ctx.lineTo(552, 118); ctx.lineTo(528, 156); ctx.lineTo(504, 118);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#ffd166';
  ctx.beginPath();
  ctx.moveTo(528, 84); ctx.lineTo(552, 118); ctx.lineTo(528, 118);
  ctx.closePath(); ctx.fill();
  for (let i = 0; i < 4; i += 1) {
    disc(ctx, 524 + (i % 2) * 9, 166 + i * 13, 3.4, ['#2a9d8f', '#f15bb5', '#fee440', '#e4572e'][i]);
  }
  // terraced hillside
  const terraces = ['#7fb069', '#6a9a58', '#8fbc6e', '#5d8a4e', '#7fb069', '#4e7a44'];
  terraces.forEach((colour, i) => {
    const y = 196 + i * 46;
    ctx.fillStyle = colour;
    ctx.beginPath();
    ctx.moveTo(0, y + 18);
    ctx.quadraticCurveTo(200, y - 16, 420, y + 6);
    ctx.quadraticCurveTo(530, y + 16, 596, y - 4);
    ctx.lineTo(596, 472);
    ctx.lineTo(0, 472);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(46,90,50,0.5)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, y + 18);
    ctx.quadraticCurveTo(200, y - 16, 420, y + 6);
    ctx.quadraticCurveTo(530, y + 16, 596, y - 4);
    ctx.stroke();
  });
  // crop rows + flower bands
  for (let i = 0; i < 5; i += 1) {
    flowerPatch(ctx, 131 + i * 7, 8, 232 + i * 46, 580, 20,
      i === 2 && has('flowers') ? ['#4361ee', '#9b5de5', '#ffffff'] : ['#ff8fab', '#ffd166', '#ffffff'], 34);
  }
  // waterfall between the terraces
  const fallW = has('waterfall') ? 13 : 26;
  verticalWash(ctx, 92 - fallW / 2, 196, fallW, 196, [[0, '#cfeef7'], [1, '#7fc4d8']]);
  ctx.strokeStyle = 'rgba(255,255,255,0.75)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 4; i += 1) {
    ctx.beginPath();
    ctx.moveTo(92 - fallW / 2 + 3 + i * (fallW / 3.4), 200);
    ctx.lineTo(92 - fallW / 2 + 1 + i * (fallW / 3.4), 388);
    ctx.stroke();
  }
  ctx.fillStyle = '#a8dcea';
  ctx.beginPath();
  ctx.ellipse(92, 402, 52, 14, 0, 0, Math.PI * 2);
  ctx.fill();
  ripples(ctx, 149, 52, 394, 84, 14, 'rgba(255,255,255,0.7)', 8);
  // pines along the top terrace
  pineTree(ctx, 176, 238, 86, '#2e5d43', '#3d7a57');
  pineTree(ctx, 228, 246, 66, '#2e5d43', '#3d7a57');
  if (!has('pine')) pineTree(ctx, 316, 240, 78, '#2e5d43', '#3d7a57');
  pineTree(ctx, 566, 250, 92, '#2e5d43', '#3d7a57');
  roundTree(ctx, 500, 330, 36, '#35704a', '#4c9455', '#e63946', 10, 157);
  // garden house
  stiltHouse(ctx, 372, 352, 104, 96, '#e3c491', has('roof') ? '#2a7f9e' : '#8a4a2b', has('window') ? [0, 1] : [0], 9);
  // winding path
  ctx.strokeStyle = '#e6d3a3';
  ctx.lineWidth = 17;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(250, 472);
  ctx.quadraticCurveTo(300, 410, 392, 392);
  ctx.quadraticCurveTo(470, 378, 452, 306);
  ctx.stroke();
  // fence with a pennant
  ctx.strokeStyle = '#7a5a38';
  ctx.lineWidth = 4;
  for (let i = 0; i < 6; i += 1) {
    const fx = 140 + i * 34;
    ctx.beginPath(); ctx.moveTo(fx, 448); ctx.lineTo(fx, 416); ctx.stroke();
  }
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(132, 428); ctx.lineTo(318, 428); ctx.stroke();
  if (!has('pennant')) {
    ctx.fillStyle = '#f15bb5';
    ctx.beginPath();
    ctx.moveTo(242, 416); ctx.lineTo(266, 422); ctx.lineTo(242, 430);
    ctx.closePath(); ctx.fill();
  }
  // scarecrow
  ctx.strokeStyle = '#6e4f33';
  ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(176, 356); ctx.lineTo(176, 300); ctx.stroke();
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(148, 316); ctx.lineTo(204, 310); ctx.stroke();
  ctx.fillStyle = '#e4572e';
  ctx.fillRect(162, 306, 28, 34);
  disc(ctx, 176, 294, 11, '#e8c98a');
  if (!has('scarecrow-hat')) {
    ctx.fillStyle = '#f2c14e';
    ctx.beginPath();
    ctx.ellipse(176, 286, 19, 5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(166, 272, 20, 14);
  }
  // the garden goat
  if (!has('goat')) {
    ctx.fillStyle = '#f2ead8';
    ctx.beginPath();
    ctx.ellipse(540, 428, 26, 15, 0, 0, Math.PI * 2);
    ctx.fill();
    disc(ctx, 568, 414, 10, '#f2ead8');
    ctx.strokeStyle = '#d8c9a8';
    ctx.lineWidth = 3.4;
    ctx.beginPath();
    ctx.moveTo(564, 406); ctx.quadraticCurveTo(556, 396, 550, 398);
    ctx.moveTo(572, 405); ctx.quadraticCurveTo(568, 394, 562, 395);
    ctx.stroke();
    ctx.strokeStyle = '#e6dcc4';
    ctx.lineWidth = 5;
    for (const lx of [522, 536, 552, 562]) {
      ctx.beginPath(); ctx.moveTo(lx, 438); ctx.lineTo(lx, 458); ctx.stroke();
    }
    disc(ctx, 571, 412, 2, '#333333');
    ctx.fillStyle = '#e8dcc0';
    ctx.beginPath();
    ctx.moveTo(515, 420); ctx.lineTo(504, 410); ctx.lineTo(517, 432);
    ctx.closePath(); ctx.fill();
  }
  person(ctx, 452, 356, 58, '#4361ee', '#c98a5e', '#ffd166');
}

function paintLanternNight(ctx, has) {
  verticalWash(ctx, 0, 0, 596, 300, [[0, '#101c33'], [0.7, '#1d3350'], [1, '#2c4a63']]);
  stars(ctx, 181, 130, 210);
  if (!has('bright-star')) {
    glowDisc(ctx, 150, 74, 4.5, '#ffffff', 'rgba(255,246,200,0.8)');
    ctx.strokeStyle = 'rgba(255,246,200,0.9)';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(150, 56); ctx.lineTo(150, 92);
    ctx.moveTo(132, 74); ctx.lineTo(168, 74);
    ctx.stroke();
  }
  // moon: full on the left, a crescent on the right
  glowDisc(ctx, 492, 76, 30, '#f7ecc8', 'rgba(247,236,200,0.35)');
  disc(ctx, 482, 66, 6, 'rgba(200,185,150,0.55)');
  disc(ctx, 504, 88, 4.5, 'rgba(200,185,150,0.5)');
  if (has('moon')) disc(ctx, 512, 64, 26, '#16263f');
  cloud(ctx, 210, 66, 0.8, 'rgba(38,58,84,0.9)');
  cloud(ctx, 380, 120, 0.6, 'rgba(38,58,84,0.85)');
  ridge(ctx, [[0, 250], [110, 176], [240, 232], [370, 168], [596, 238]], '#1c3348');
  for (const p of scatter(191, 22, 8, 196, 580, 56)) pineTree(ctx, p.x, p.y + 54, 30 + p.r * 26, '#12283a', '#1a3648');
  verticalWash(ctx, 0, 286, 596, 186, [[0, '#274b63'], [1, '#12283e']]);
  ripples(ctx, 197, 8, 300, 580, 160, 'rgba(180,215,240,0.22)', 40);
  // moon path
  for (const p of scatter(199, 26, 452, 296, 84, 150)) {
    ctx.fillStyle = `rgba(247,236,200,${(0.18 + p.r * 0.4).toFixed(2)})`;
    ctx.fillRect(p.x, p.y, 10 + p.r * 26, 2.4);
  }
  // shore houses with lit windows
  stiltHouse(ctx, 26, 330, 122, 114, '#5d4a63', '#33283f', has('window') ? [1] : [0, 1], 13);
  stiltHouse(ctx, 446, 322, 108, 100, '#4a5568', '#2b3444', [0], 14);
  roundTree(ctx, 196, 340, 42, '#17382c', '#1f4a38', null, 0, 211);
  // owl on the branch
  if (!has('owl')) {
    ctx.fillStyle = '#8a6b4a';
    ctx.beginPath();
    ctx.ellipse(222, 262, 10, 14, 0, 0, Math.PI * 2);
    ctx.fill();
    disc(ctx, 218, 254, 4.6, '#f7ecc8');
    disc(ctx, 226, 254, 4.6, '#f7ecc8');
    disc(ctx, 218, 254, 2, '#222222');
    disc(ctx, 226, 254, 2, '#222222');
    ctx.fillStyle = '#e8a33d';
    ctx.beginPath();
    ctx.moveTo(219, 260); ctx.lineTo(225, 260); ctx.lineTo(222, 265);
    ctx.closePath(); ctx.fill();
  }
  // a string of lanterns over the shore
  ctx.strokeStyle = 'rgba(20,16,12,0.9)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(150, 250);
  ctx.quadraticCurveTo(298, 306, 446, 246);
  ctx.stroke();
  const stringColours = ['#ff8a5c', '#ffd166', '#ff6b9d', '#7bd8a8', '#ffd166', '#ff8a5c'];
  stringColours.forEach((colour, i) => {
    const t = (i + 0.5) / stringColours.length;
    const lx = 150 + 296 * t;
    const ly = (1 - t) * (1 - t) * 250 + 2 * (1 - t) * t * 306 + t * t * 246;
    const body = has('string-lantern') && i === 3 ? '#5c8aff' : colour;
    lantern(ctx, lx, ly + 20, 11, body, 0.4);
  });
  // the night ferry, silhouette with a bow lantern
  boat(ctx, 238, 386, 170, '#243447', '#3a4a5e', has('flag') ? null : '#c9a44a');
  if (!has('boat-lantern')) lantern(ctx, 252, 348, 10, '#ffcf6e', 0.55);
  // floating lanterns + their reflections
  const floats = [[86, 398, '#ff8a5c'], [150, 434, '#ffd166'], [462, 416, '#ff6b9d'], [528, 446, '#7bd8a8'], [356, 448, '#ffd166']];
  floats.forEach(([lx, ly, colour], i) => {
    const body = has('float-lantern') && i === 2 ? '#5c8aff' : colour;
    if (!(has('reflection') && i === 1)) {
      ctx.fillStyle = 'rgba(255,190,100,0.28)';
      ctx.beginPath();
      ctx.ellipse(lx, ly + 20, 15, 4.5, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    lantern(ctx, lx, ly, 12, body, 0.45);
  });
  // fireflies over the reeds
  const flies = scatter(223, has('fireflies') ? 6 : 18, 16, 356, 150, 96);
  for (const p of flies) glowDisc(ctx, p.x, p.y, 1.8, '#ffe98a', 'rgba(255,233,138,0.55)');
  ctx.strokeStyle = '#14342a';
  ctx.lineWidth = 3;
  for (const p of scatter(227, 26, 6, 428, 170, 30)) {
    ctx.beginPath();
    ctx.moveTo(p.x, 472);
    ctx.quadraticCurveTo(p.x + 4, p.y + 16, p.x + (p.r - 0.5) * 14, p.y);
    ctx.stroke();
  }
  person(ctx, 330, 372, 46, '#5d4a63', '#a96f47', null);
}

export const SCENES = [
  {
    id: 'dawn-pier',
    name: 'Scene 1 · Dawn Ferry Pier',
    subtitle: 'The first ferry is loading. Seven things are not as they were.',
    seconds: 170,
    paint: paintDawnPier,
    differences: [
      { id: 'flag', x: 494, y: 265, r: 42, label: 'the ferry flag changed colour' },
      { id: 'window', x: 64, y: 288, r: 36, label: 'a house window went dark' },
      { id: 'bird', x: 472, y: 84, r: 34, label: 'a bird left the flock' },
      { id: 'crate', x: 159, y: 387, r: 38, label: 'a crate vanished from the pier' },
      { id: 'lantern', x: 261, y: 340, r: 36, label: 'the pier lantern is gone' },
      { id: 'fruit', x: 196, y: 292, r: 46, label: 'the tree fruit turned purple' },
      { id: 'hat', x: 232, y: 370, r: 34, label: 'the fisherman changed hats' },
    ],
  },
  {
    id: 'market-morning',
    name: 'Scene 2 · Market Morning',
    subtitle: 'Stalls open, bunting up. Eight quiet changes hide in the crowd.',
    seconds: 190,
    paint: paintMarket,
    differences: [
      { id: 'awning', x: 298, y: 262, r: 52, label: 'the middle awning changed colour' },
      { id: 'sign', x: 98, y: 218, r: 38, label: 'the stall sign shows a star now' },
      { id: 'cat', x: 560, y: 396, r: 40, label: 'the market cat wandered off' },
      { id: 'oranges', x: 40, y: 316, r: 40, label: 'the oranges became green apples' },
      { id: 'lamp', x: 526, y: 138, r: 36, label: 'a hanging lamp is missing' },
      { id: 'bunting', x: 384, y: 82, r: 38, label: 'one bunting flag turned white' },
      { id: 'jar', x: 456, y: 424, r: 36, label: 'a clay jar changed colour' },
      { id: 'shirt', x: 202, y: 398, r: 40, label: 'a shopper changed shirts' },
    ],
  },
  {
    id: 'hillside-gardens',
    name: 'Scene 3 · Hillside Gardens',
    subtitle: 'Terraces, a waterfall and one goat. Ten differences to find.',
    seconds: 210,
    paint: paintGardens,
    differences: [
      { id: 'kite', x: 528, y: 120, r: 44, label: 'the kite changed colour' },
      { id: 'waterfall', x: 92, y: 292, r: 46, label: 'the waterfall narrowed' },
      { id: 'pine', x: 316, y: 202, r: 44, label: 'a pine tree is missing' },
      { id: 'roof', x: 424, y: 282, r: 50, label: 'the garden house roof changed colour' },
      { id: 'window', x: 448, y: 310, r: 38, label: 'a second window lit up' },
      { id: 'flowers', x: 298, y: 334, r: 52, label: 'a flower band turned blue and purple' },
      { id: 'pennant', x: 254, y: 422, r: 36, label: 'the fence pennant is gone' },
      { id: 'scarecrow-hat', x: 176, y: 284, r: 36, label: 'the scarecrow lost its hat' },
      { id: 'goat', x: 540, y: 426, r: 44, label: 'the garden goat wandered off' },
      { id: 'cloud', x: 372, y: 128, r: 40, label: 'a small cloud drifted away' },
    ],
  },
  {
    id: 'lantern-night',
    name: 'Scene 4 · Lantern Night',
    subtitle: 'The festival of lights. Ten differences glow — or stop glowing.',
    seconds: 230,
    paint: paintLanternNight,
    differences: [
      { id: 'moon', x: 492, y: 76, r: 48, label: 'the moon became a crescent' },
      { id: 'bright-star', x: 150, y: 74, r: 38, label: 'the brightest star went out' },
      { id: 'window', x: 52, y: 282, r: 38, label: 'a house window went dark' },
      { id: 'owl', x: 222, y: 258, r: 36, label: 'the owl flew away' },
      { id: 'string-lantern', x: 323, y: 296, r: 38, label: 'a string lantern changed colour' },
      { id: 'flag', x: 390, y: 336, r: 38, label: 'the night ferry lost its flag' },
      { id: 'boat-lantern', x: 252, y: 348, r: 36, label: 'the bow lantern is gone' },
      { id: 'float-lantern', x: 462, y: 416, r: 38, label: 'a floating lantern changed colour' },
      { id: 'reflection', x: 150, y: 454, r: 38, label: 'a lantern lost its reflection' },
      { id: 'fireflies', x: 90, y: 400, r: 52, label: 'most of the fireflies left' },
    ],
  },
];

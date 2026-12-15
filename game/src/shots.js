// Screenshot scenes behind ?shot=cover|market|night|clear. Each one stages
// the real game — real finds through the real rules — at a fixed moment, so
// the frame is exactly what a player sees and repeats byte for byte.

import { SCREEN_CLEAR, SCREEN_PLAY } from './state.js';

function findFirst(game, count) {
  for (const diff of game.scene.differences.slice(0, count)) {
    game.mark(diff.x, diff.y, 1);
  }
}

export function stageShot(name, game) {
  game.score = 0;
  game.unlocked = 4;
  if (name === 'market') {
    game.startScene(1);
    game.score = 1840;
    findFirst(game, 3);
    game.timeLeft = 121;
    game.cursor = { panel: 1, x: 298, y: 262, visible: true };
  } else if (name === 'night') {
    game.startScene(3);
    game.score = 5620;
    findFirst(game, 4);
    game.useHint();
    game.timeLeft = 143;
    game.cursor = { panel: 0, x: 462, y: 416, visible: true };
  } else if (name === 'clear') {
    game.startScene(2);
    game.score = 3980;
    findFirst(game, game.scene.differences.length);
    game.screen = SCREEN_CLEAR;
    game.cursor = { panel: 1, x: 298, y: 236, visible: false };
  } else {
    // cover: dawn pier, three found, four still hiding
    game.startScene(0);
    findFirst(game, 3);
    game.timeLeft = 128;
    game.cursor = { panel: 1, x: 261, y: 340, visible: true };
  }
  if (game.screen !== SCREEN_CLEAR) game.screen = SCREEN_PLAY;
  game.messageAge = 0;
  game.lastFoundAge = 2; // no half-finished pulse in a still frame
  game.hintAge = 0.4;
  return { time: 1.25 };
}

// Pure game rules: scenes, finds, timer, score, hints and combos.
// No DOM and no canvas here, so the whole hunt can be tested headlessly.

import { RULES } from './config.js';
import { SCENES } from './scenes.js';

export const SCREEN_TITLE = 'title';
export const SCREEN_PLAY = 'play';
export const SCREEN_CLEAR = 'clear';
export const SCREEN_OVER = 'over';
export const SCREEN_WIN = 'win';

export class TwinLakes {
  constructor() {
    this.screen = SCREEN_TITLE;
    this.sceneIndex = 0;
    this.score = 0;
    this.best = 0;
    this.unlocked = 1;
    this.resetScene(0);
  }

  get scene() {
    return SCENES[this.sceneIndex];
  }

  get remaining() {
    return this.scene.differences.length - this.found.size;
  }

  get totalDifferences() {
    return SCENES.reduce((sum, scene) => sum + scene.differences.length, 0);
  }

  resetScene(index) {
    this.sceneIndex = index;
    this.found = new Set();
    this.timeLeft = this.scene.seconds;
    this.hintsLeft = RULES.hintsPerScene;
    this.mistakes = 0;
    this.combo = 0;
    this.sinceFind = Infinity;
    this.hintId = null;
    this.hintAge = 0;
    this.lastFoundId = null;
    this.lastFoundAge = 0;
    this.wrongMarks = []; // {x, y, panel, age} in scene coordinates
    this.message = '';
    this.messageAge = 0;
    this.sceneScore = 0;
  }

  startRun() {
    this.score = 0;
    this.unlocked = Math.max(this.unlocked, 1);
    this.resetScene(0);
    this.screen = SCREEN_PLAY;
  }

  startScene(index) {
    if (index < 0 || index >= SCENES.length || index >= this.unlocked) return false;
    this.resetScene(index);
    this.screen = SCREEN_PLAY;
    return true;
  }

  /** Advance timers and fading marks by `dt` seconds. */
  tick(dt) {
    if (this.screen !== SCREEN_PLAY) return;
    this.timeLeft = Math.max(0, this.timeLeft - dt);
    this.sinceFind += dt;
    this.lastFoundAge += dt;
    this.messageAge += dt;
    if (this.hintId) {
      this.hintAge += dt;
      if (this.hintAge > 3.2) this.hintId = null;
    }
    for (const mark of this.wrongMarks) mark.age += dt;
    this.wrongMarks = this.wrongMarks.filter((mark) => mark.age < 0.9);
    if (this.timeLeft <= 0 && this.remaining > 0) {
      this.screen = SCREEN_OVER;
      this.message = 'The light faded with differences still hiding.';
    }
  }

  /**
   * A click (or keyboard mark) at scene coordinates x,y on either panel.
   * Returns 'found', 'wrong', 'already' or 'ignored'.
   */
  mark(x, y, panel) {
    if (this.screen !== SCREEN_PLAY) return 'ignored';
    let nearest = null;
    let nearestDist = Infinity;
    for (const diff of this.scene.differences) {
      const dist = Math.hypot(x - diff.x, y - diff.y);
      if (dist <= diff.r && dist < nearestDist) {
        nearest = diff;
        nearestDist = dist;
      }
    }
    if (nearest && this.found.has(nearest.id)) return 'already';
    if (!nearest) {
      this.mistakes += 1;
      this.combo = 0;
      this.timeLeft = Math.max(0, this.timeLeft - RULES.wrongPenaltySeconds);
      this.score = Math.max(0, this.score - RULES.wrongPenaltyPoints);
      this.wrongMarks.push({ x, y, panel, age: 0 });
      this.message = `Not there — minus ${RULES.wrongPenaltySeconds} seconds.`;
      this.messageAge = 0;
      if (this.timeLeft <= 0) {
        this.screen = SCREEN_OVER;
        this.message = 'The light faded with differences still hiding.';
      }
      return 'wrong';
    }
    this.found.add(nearest.id);
    this.combo = this.sinceFind <= RULES.comboWindowSeconds ? this.combo + 1 : 0;
    this.sinceFind = 0;
    const gained = RULES.findPoints + this.combo * RULES.comboStepPoints;
    this.score += gained;
    this.sceneScore += gained;
    this.lastFoundId = nearest.id;
    this.lastFoundAge = 0;
    if (this.hintId === nearest.id) this.hintId = null;
    this.message = this.combo > 0
      ? `Found it — ${nearest.label}. Combo x${this.combo + 1}, +${gained}.`
      : `Found it — ${nearest.label}. +${gained}.`;
    this.messageAge = 0;
    if (this.remaining === 0) this.clearScene();
    return 'found';
  }

  clearScene() {
    const bonus = Math.round(this.timeLeft) * RULES.timeBonusPerSecond;
    this.score += bonus;
    this.sceneScore += bonus;
    this.timeBonus = bonus;
    this.unlocked = Math.min(SCENES.length, Math.max(this.unlocked, this.sceneIndex + 2));
    this.best = Math.max(this.best, this.score);
    this.screen = this.sceneIndex === SCENES.length - 1 ? SCREEN_WIN : SCREEN_CLEAR;
  }

  /** Spend a hint: pulse a ring around one unfound difference. */
  useHint() {
    if (this.screen !== SCREEN_PLAY || this.hintsLeft <= 0 || this.remaining === 0) return null;
    const unfound = this.scene.differences.filter((diff) => !this.found.has(diff.id));
    // Deterministic choice: the unfound difference nearest the picture centre
    // that is not already being hinted, so hints feel fair, never random.
    const sorted = [...unfound].sort((a, b) =>
      Math.hypot(a.x - 298, a.y - 236) - Math.hypot(b.x - 298, b.y - 236));
    const pick = sorted.find((diff) => diff.id !== this.hintId) ?? sorted[0];
    this.hintsLeft -= 1;
    this.hintId = pick.id;
    this.hintAge = 0;
    this.score = Math.max(0, this.score - RULES.hintPenaltyPoints);
    this.message = `Hint spent (−${RULES.hintPenaltyPoints}). Watch the golden ring.`;
    this.messageAge = 0;
    return pick;
  }

  nextScene() {
    if (this.sceneIndex + 1 >= SCENES.length) return false;
    this.resetScene(this.sceneIndex + 1);
    this.screen = SCREEN_PLAY;
    return true;
  }

  retryScene() {
    this.score = Math.max(0, this.score - this.sceneScore);
    this.resetScene(this.sceneIndex);
    this.screen = SCREEN_PLAY;
  }
}

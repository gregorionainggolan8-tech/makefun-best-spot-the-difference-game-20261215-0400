// Twin Lakes — layout, palette and tuning in one place.
// The logical stage is 1280x720; the renderer scales it to the window, so
// hit-testing and painting never depend on the real screen size.

export const STAGE = { width: 1280, height: 720 };

/** The two picture panels, in stage coordinates. */
export const PANELS = [
  { x: 28, y: 118, width: 596, height: 472 },
  { x: 656, y: 118, width: 596, height: 472 },
];

/** Scene painters draw in panel-local coordinates: 0..596 by 0..472. */
export const SCENE = { width: 596, height: 472 };

export const RULES = {
  hintsPerScene: 3,
  wrongPenaltySeconds: 5,
  wrongPenaltyPoints: 40,
  hintPenaltyPoints: 120,
  findPoints: 200,
  comboWindowSeconds: 6,
  comboStepPoints: 50,
  timeBonusPerSecond: 4,
};

export const INK = {
  backdrop: '#17222e',
  backdropDeep: '#0e1620',
  frame: '#f3e5c3',
  frameEdge: '#8a6b3f',
  panelShadow: 'rgba(0,0,0,0.45)',
  text: '#f7efdb',
  muted: '#b9c4c9',
  accent: '#ffb84d',
  accentDeep: '#e07b2a',
  found: '#37e08b',
  foundRing: '#0c5c36',
  wrong: '#ff5a5a',
  hint: '#ffe45e',
  chip: 'rgba(14,26,36,0.82)',
  chipEdge: 'rgba(243,229,195,0.35)',
};

export const FONT = '"Trebuchet MS", "Segoe UI", system-ui, sans-serif';
export const DISPLAY_FONT = 'Georgia, "Times New Roman", serif';

export const BEST_KEY = 'twin-lakes.best';

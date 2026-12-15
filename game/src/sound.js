// Synthesized sound: no audio files. A soft two-note chime on a find, a low
// thud on a miss, a shimmer for a hint and a small fanfare at the end.

export class SoundBank {
  constructor() {
    this.context = null;
    this.muted = false;
  }

  ensure() {
    if (!this.context) {
      const AudioCtor = window.AudioContext || window.webkitAudioContext;
      if (AudioCtor) this.context = new AudioCtor();
    }
    if (this.context && this.context.state === 'suspended') this.context.resume();
    return this.context;
  }

  tone(frequency, start, length, type = 'sine', volume = 0.16) {
    const ctx = this.ensure();
    if (!ctx || this.muted) return;
    const at = ctx.currentTime + start;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(frequency, at);
    gain.gain.setValueAtTime(0, at);
    gain.gain.linearRampToValueAtTime(volume, at + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, at + length);
    osc.connect(gain).connect(ctx.destination);
    osc.start(at);
    osc.stop(at + length + 0.05);
  }

  found(combo) {
    const base = 659.25 * Math.pow(1.0595, Math.min(combo, 6));
    this.tone(base, 0, 0.28, 'sine', 0.18);
    this.tone(base * 1.5, 0.07, 0.36, 'sine', 0.15);
    this.tone(base * 2, 0.14, 0.3, 'triangle', 0.08);
  }

  wrong() {
    this.tone(130, 0, 0.22, 'triangle', 0.2);
    this.tone(98, 0.05, 0.26, 'triangle', 0.16);
  }

  hint() {
    [880, 1174.66, 1567.98].forEach((f, i) => this.tone(f, i * 0.09, 0.32, 'sine', 0.1));
  }

  clear() {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => this.tone(f, i * 0.13, 0.5, 'triangle', 0.16));
  }

  over() {
    [392, 329.63, 261.63].forEach((f, i) => this.tone(f, i * 0.18, 0.5, 'sine', 0.14));
  }

  click() {
    this.tone(740, 0, 0.08, 'triangle', 0.07);
  }
}

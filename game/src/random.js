// mulberry32: a tiny seeded generator. Every scatter of stars, flowers or
// ripples in the scenes comes from a fixed seed, so both panels — and every
// screenshot — are identical on every run.

export function createRandom(seed) {
  let a = seed | 0;
  return function next() {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** A deterministic list of `count` points inside a box, from `seed`. */
export function scatter(seed, count, x, y, width, height) {
  const rand = createRandom(seed);
  const points = [];
  for (let i = 0; i < count; i += 1) {
    points.push({ x: x + rand() * width, y: y + rand() * height, r: rand() });
  }
  return points;
}

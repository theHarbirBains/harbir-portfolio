// The night behind the hero, drawn in code: a ridge of mountains, two lines of pines, and stars.
// Every shape comes from a fixed seed, so the scene is the same on every build.

import { r1, seeded } from './seeded';

/** The landscape layers share one drawing box, anchored to the hero's bottom edge. */
export const SCENE_W = 1600;
export const SCENE_H = 600;

const r0 = Math.round;

/** A mountain ridge, jagged as real ridges are (midpoint displacement), closed to the bottom. */
export function mountains(seed: number, base: number, amp: number, roughness = 0.52) {
  const rand = seeded(seed);
  const n = 128;
  const ys = new Array<number>(n + 1);
  ys[0] = base - rand() * amp * 0.6;
  ys[n] = base - rand() * amp * 0.6;
  let scale = amp;
  for (let step = n; step > 1; step /= 2) {
    const half = step / 2;
    for (let i = half; i < n; i += step) ys[i] = (ys[i - half] + ys[i + half]) / 2 + (rand() - 0.5) * scale;
    scale *= roughness;
  }
  const pts = ys.map((y, i) => `${r0((i * SCENE_W) / n)} ${r0(Math.min(y, SCENE_H))}`);
  return `M0 ${SCENE_H}L${pts.join('L')}L${SCENE_W} ${SCENE_H}Z`;
}

/** One pine: tiers of drooping branches narrowing to a point, standing on (x, y). */
function pine(x: number, y: number, h: number, tiers: number, rand: () => number) {
  const w = h * (0.32 + rand() * 0.1);
  const lean = (rand() - 0.5) * h * 0.05;
  const at = (f: number) => y - h * f;
  const steps = tiers === 3 ? [0, 0.34, 0.6] : [0, 0.28, 0.5, 0.7];
  const left: string[] = [`${r0(x - w / 2)} ${r0(y)}`];
  const right: string[] = [`${r0(x + w / 2)} ${r0(y)}`];
  for (let k = 1; k < steps.length; k++) {
    const f = steps[k];
    const outer = (w / 2) * (1 - f) * (0.85 + rand() * 0.3);
    const notch = outer * 0.42;
    const sway = lean * f;
    left.push(`${r0(x + sway - notch)} ${r0(at(f + 0.07))}`, `${r0(x + sway - outer)} ${r0(at(f))}`);
    right.push(`${r0(x + sway + notch)} ${r0(at(f + 0.07))}`, `${r0(x + sway + outer)} ${r0(at(f))}`);
  }
  return `M${left.join('L')}L${r0(x + lean)} ${r0(at(1))}L${right.reverse().join('L')}Z`;
}

/** A rolling hill crowded with pines along its top, closed to the bottom. */
export function forest(
  seed: number,
  { base, roll, min, max, gap, tiers }: { base: number; roll: number; min: number; max: number; gap: number; tiers: 3 | 4 },
) {
  const rand = seeded(seed);
  const f1 = 0.0018 + rand() * 0.0016;
  const f2 = 0.006 + rand() * 0.004;
  const p1 = rand() * 6.28;
  const p2 = rand() * 6.28;
  const ground = (x: number) => base + Math.sin(x * f1 + p1) * roll + Math.sin(x * f2 + p2) * roll * 0.3;

  let d = `M0 ${SCENE_H}`;
  for (let x = 0; x <= SCENE_W; x += 25) d += `L${x} ${r0(ground(x))}`;
  d += `L${SCENE_W} ${SCENE_H}Z`;

  // Stands of taller trees and lower ones, with the odd clearing.
  const stand = rand() * 6.28;
  for (let x = -20; x < SCENE_W + 20; x += gap * (0.55 + rand() * 0.9)) {
    if (rand() < 0.06) continue;
    const tall = 0.5 + 0.5 * Math.sin(x * 0.004 + stand);
    const h = min + (max - min) * (0.35 * tall + 0.65 * rand());
    d += pine(x, ground(x) + 4, h, tiers, rand);
  }
  return d;
}

/** A square tile of stars, as an SVG data URI for a repeating background. */
export function starTile(seed: number, size: number, count: number) {
  const rand = seeded(seed);
  let circles = '';
  for (let i = 0; i < count; i++) {
    const bright = rand() < 0.12;
    const r = bright ? 0.9 + rand() * 0.6 : 0.4 + rand() * 0.4;
    const o = bright ? 0.7 + rand() * 0.3 : 0.25 + rand() * 0.4;
    circles += `<circle cx='${r1(rand() * size)}' cy='${r1(rand() * size)}' r='${r1(r)}' fill-opacity='${o.toFixed(2)}'/>`;
  }
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='${size}' height='${size}'><g fill='#e9edff'>${circles}</g></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

/** A few brighter stars that twinkle, placed in the upper sky (percentages of the hero). */
export function twinkles(seed: number, n: number) {
  const rand = seeded(seed);
  return Array.from({ length: n }, () => ({
    x: r1(3 + rand() * 94),
    y: r1(3 + Math.pow(rand(), 1.3) * 46),
    size: r1(1.6 + rand() * 1.3),
    dur: r1(3.4 + rand() * 4),
    delay: r1(-rand() * 7),
  }));
}

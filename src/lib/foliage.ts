// Leafy branches for the hero's frame, drawn in code: each branch is a gentle curve from a
// corner (or an edge) into the screen, with leaves alternating along it and one at its tip.
// A fixed seed draws the same foliage on every build.

import { r1, seeded } from './seeded';

export type LeafShape = { x: number; y: number; angle: number; d: string; rib: string; tone: number };
export type Cluster = { stems: string[]; leaves: LeafShape[]; size: number };

/** One leaf, lying along +x from its stalk: a pointed oval with a slight lean, and its midrib. */
function leafPath(length: number, width: number, lean: number) {
  const L = length;
  const W = width;
  const d =
    `M0 0C${r1(L * 0.22)} ${r1(-W * (1 + lean))} ${r1(L * 0.72)} ${r1(-W * 0.9)} ${r1(L)} 0` +
    `C${r1(L * 0.7)} ${r1(W * (0.85 - lean))} ${r1(L * 0.24)} ${r1(W)} 0 0Z`;
  const rib = `M${r1(L * 0.04)} 0Q${r1(L * 0.5)} ${r1(-W * 0.12)} ${r1(L * 0.9)} 0`;
  return { d, rib };
}

/**
 * A cluster grown from the top-left corner (or, for `side`, from the middle of the left edge)
 * of a square `size` box. Flip it with CSS for the other corners and edges.
 */
export function cluster(seed: number, kind: 'corner' | 'side', size = 600, branches = 4): Cluster {
  const rand = seeded(seed);
  const stems: string[] = [];
  const leaves: LeafShape[] = [];
  const k = size / 600;

  for (let b = 0; b < branches; b++) {
    const spread = kind === 'corner' ? 70 : 80;
    const base = kind === 'corner' ? 10 : -40;
    const deg = base + (b * spread) / Math.max(1, branches - 1) + (rand() - 0.5) * 12;
    const rad = (deg * Math.PI) / 180;
    const len = size * (0.5 + rand() * 0.38);
    const ox = kind === 'corner' ? rand() * 30 * k : -10 * k;
    const oy = kind === 'corner' ? rand() * 30 * k : size / 2 + (rand() - 0.5) * 80 * k;
    const ex = ox + Math.cos(rad) * len;
    const ey = oy + Math.sin(rad) * len;
    const bend = (rand() - 0.5) * 0.7;
    const cx = ox + Math.cos(rad + bend) * len * 0.5;
    const cy = oy + Math.sin(rad + bend) * len * 0.5;
    stems.push(`M${r1(ox)} ${r1(oy)}Q${r1(cx)} ${r1(cy)} ${r1(ex)} ${r1(ey)}`);

    const n = 7 + Math.floor(rand() * 4);
    for (let i = 0; i <= n; i++) {
      const tip = i === n;
      const t = tip ? 1 : 0.1 + (i / n) * 0.86;
      const u = 1 - t;
      const x = u * u * ox + 2 * u * t * cx + t * t * ex;
      const y = u * u * oy + 2 * u * t * cy + t * t * ey;
      const tx = 2 * u * (cx - ox) + 2 * t * (ex - cx);
      const ty = 2 * u * (cy - oy) + 2 * t * (ey - cy);
      const along = (Math.atan2(ty, tx) * 180) / Math.PI;
      const side = i % 2 === 0 ? 1 : -1;
      const angle = tip ? along : along + side * (34 + rand() * 26);
      const length = (tip ? 96 : 104 - t * 38) * (0.72 + rand() * 0.5) * k;
      const width = length * (0.27 + rand() * 0.1);
      const { d, rib } = leafPath(length, width, (rand() - 0.5) * 0.3);
      leaves.push({ x: r1(x), y: r1(y), angle: r1(angle), d, rib, tone: Math.floor(rand() * 3) });
    }
  }
  return { stems, leaves, size };
}

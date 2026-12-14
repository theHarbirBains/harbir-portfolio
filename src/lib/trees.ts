// The hero's frame, after his reference: an old tree at each side whose limbs arch in over the
// top, leaves gathered along them, and undergrowth along the bottom (low leaves, a few tall
// broad-leaved stalks and grass). Drawn in code from a fixed seed, so every build is the same.
// A tree is drawn as the left one, rooted at its bottom-left; mirror it for the right.
// Leaves are a handful of shapes per piece, each placed many times (scaled and turned), so the
// page carries a few shapes and many placements rather than hundreds of paths.

import { r1, seeded } from './seeded';

type P = [number, number];
type Curve = [P, P, P, P];
export type Shape = { d: string; rib?: string };
export type Leaf = { x: number; y: number; angle: number; s: number; k: number; tone: number };
export type Growth = { wood: string[]; grain: string[]; lit: string[]; shapes: Shape[]; leaves: Leaf[] };

/** The tree's drawing box. */
export const TREE_W = 700;
export const TREE_H = 1000;

/** One leaf, lying along +x from its stalk: a pointed oval with a slight lean, and its midrib. */
export function leafPath(length: number, width: number, lean: number) {
  const L = length;
  const W = width;
  const d =
    `M0 0C${r1(L * 0.22)} ${r1(-W * (1 + lean))} ${r1(L * 0.72)} ${r1(-W * 0.9)} ${r1(L)} 0` +
    `C${r1(L * 0.7)} ${r1(W * (0.85 - lean))} ${r1(L * 0.24)} ${r1(W)} 0 0Z`;
  const rib = `M${r1(L * 0.04)} 0Q${r1(L * 0.5)} ${r1(-W * 0.12)} ${r1(L * 0.9)} 0`;
  return { d, rib };
}

const r0 = Math.round;
const r2 = (n: number) => Math.round(n * 100) / 100;
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

function at(c: Curve, t: number): P {
  const u = 1 - t;
  const a = u * u * u;
  const b = 3 * u * u * t;
  const d = 3 * u * t * t;
  const e = t * t * t;
  return [a * c[0][0] + b * c[1][0] + d * c[2][0] + e * c[3][0], a * c[0][1] + b * c[1][1] + d * c[2][1] + e * c[3][1]];
}

function heading(c: Curve, t: number) {
  const u = 1 - t;
  const dx = 3 * u * u * (c[1][0] - c[0][0]) + 6 * u * t * (c[2][0] - c[1][0]) + 3 * t * t * (c[3][0] - c[2][0]);
  const dy = 3 * u * u * (c[1][1] - c[0][1]) + 6 * u * t * (c[2][1] - c[1][1]) + 3 * t * t * (c[3][1] - c[2][1]);
  return Math.atan2(dy, dx);
}

/** Points across a limb at `side` (-1 to 1 of its half-width) along its length. */
function along(c: Curve, w0: number, w1: number, side: number, steps: number, from = 0, to = 1) {
  const pts: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = lerp(from, to, i / steps);
    const [x, y] = at(c, t);
    const a = heading(c, t);
    const w = (lerp(w0, w1, Math.pow(t, 0.75)) / 2) * side;
    pts.push(`${r0(x - Math.sin(a) * w)} ${r0(y + Math.cos(a) * w)}`);
  }
  return pts;
}

/** A limb: its curve drawn as a shape that tapers from w0 to w1, a little knotty along the way. */
function limb(c: Curve, w0: number, w1: number, rand: () => number, steps = 14) {
  const phase = rand() * 6.28;
  const knots = 2 + rand() * 3;
  const left: string[] = [];
  const right: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const [x, y] = at(c, t);
    const a = heading(c, t);
    const w = (lerp(w0, w1, Math.pow(t, 0.75)) * (1 + 0.07 * Math.sin(t * knots * 6.28 + phase))) / 2;
    const nx = -Math.sin(a);
    const ny = Math.cos(a);
    left.push(`${r0(x + nx * w)} ${r0(y + ny * w)}`);
    right.push(`${r0(x - nx * w)} ${r0(y - ny * w)}`);
  }
  return `M${left.join('L')}L${right.reverse().join('L')}Z`;
}

/** A curve from p, heading off at `a` (radians) for `len`, bending by `bend` on the way. */
function shoot(p: P, a: number, len: number, bend: number): Curve {
  const b = a + bend;
  return [
    p,
    [p[0] + Math.cos(a) * len * 0.35, p[1] + Math.sin(a) * len * 0.35],
    [p[0] + Math.cos(b) * len * 0.7, p[1] + Math.sin(b) * len * 0.7],
    [p[0] + Math.cos(b) * len, p[1] + Math.sin(b) * len],
  ];
}

/** A few leaf shapes, all the same length (`base`), to be placed scaled. */
function shapes(rand: () => number, n: number, base: number, width: [number, number], ribs: boolean): Shape[] {
  return Array.from({ length: n }, () => {
    const { d, rib } = leafPath(base, base * lerp(width[0], width[1], rand()), (rand() - 0.5) * 0.35);
    return ribs ? { d, rib } : { d };
  });
}

/** An old tree: a heavy trunk, a limb arching in over the top, one climbing away, one reaching
 * out to the side, each with branches and twigs, and leaves gathered at their ends. Its bark is
 * grained, and lit along the side towards the open sky. */
export function tree(seed: number): Growth {
  const rand = seeded(seed);
  const g: Growth = { wood: [], grain: [], lit: [], shapes: shapes(rand, 5, 30, [0.28, 0.38], false), leaves: [] };
  const j = (v: number, by: number) => v + (rand() - 0.5) * by;
  const clump = (x: number, y: number, n: number, r: number, size: number) => {
    for (let i = 0; i < n; i++) {
      const a = rand() * Math.PI * 2;
      const d = Math.sqrt(rand()) * r;
      g.leaves.push({
        x: r1(x + Math.cos(a) * d),
        y: r1(y + Math.sin(a) * d * 0.8),
        angle: r0((a * 180) / Math.PI + (rand() - 0.5) * 70),
        s: r2((size / 30) * (0.7 + rand() * 0.6)),
        k: Math.floor(rand() * g.shapes.length),
        tone: Math.floor(rand() * 3),
      });
    }
  };
  const bark = (c: Curve, w0: number, w1: number) => {
    g.wood.push(limb(c, w0, w1, rand));
    // Grain: long dark lines down the wood, and the moonlit edge on its sky side.
    for (const side of [-0.45, 0.05, 0.5]) g.grain.push(`M${along(c, w0, w1, side + (rand() - 0.5) * 0.15, 10, 0.04, 0.9).join('L')}`);
    g.lit.push(`M${along(c, w0, w1, 0.86, 12, 0, 0.95).join('L')}`);
  };

  const trunk: Curve = [
    [95, 1010],
    [j(70, 30), 800],
    [j(240, 40), j(690, 40)],
    [j(205, 20), 480],
  ];
  // Roots flaring into the ground.
  g.wood.push(limb([[110, 975], [40, 990], [0, 1000], [-50, 1012]], 70, 18, rand, 8));
  g.wood.push(limb([[150, 975], [200, 995], [240, 1004], [290, 1012]], 60, 14, rand, 8));
  bark(trunk, 190, 112);

  const top = at(trunk, 1);
  const limbs: { c: Curve; w0: number; w1: number; subs: number; canopy: boolean }[] = [
    {
      // The arch, in over the top.
      c: [top, [j(250, 30), j(320, 40)], [j(430, 40), j(190, 30)], [TREE_W, j(130, 30)]],
      w0: 104,
      w1: 18,
      subs: 6,
      canopy: true,
    },
    {
      // Up and away, off the top.
      c: [[top[0] - 5, top[1] + 20], [j(160, 30), 330], [j(240, 30), 160], [j(175, 30), -40]],
      w0: 84,
      w1: 30,
      subs: 3,
      canopy: false,
    },
    {
      // Out to the side.
      c: [[top[0] - 10, top[1] + 110], [130, j(520, 30)], [40, j(470, 30)], [-60, j(450, 30)]],
      w0: 64,
      w1: 26,
      subs: 2,
      canopy: false,
    },
  ];

  for (const L of limbs) {
    bark(L.c, L.w0, L.w1);
    for (let k = 0; k < L.subs; k++) {
      const t = 0.28 + (0.66 * (k + rand() * 0.7)) / L.subs;
      const p = at(L.c, t);
      const h = heading(L.c, t);
      // Branches lean away from the limb, mostly upward, the odd one drooping.
      let a = h + (k % 2 ? 1 : -1) * (0.45 + rand() * 0.55);
      if (Math.sin(a) > 0.2 && rand() < 0.7) a = h - (a - h);
      const len = (110 + rand() * 160) * (1 - t * 0.35);
      const w = lerp(L.w0, L.w1, t) * 0.42;
      const sub = shoot(p, a, len, (rand() - 0.5) * 0.7);
      g.wood.push(limb(sub, w, 3, rand, 8));
      const end = at(sub, 1);
      clump(end[0], end[1], 13, 48, 30);
      for (const tt of [0.55, 0.85]) {
        const q = at(sub, tt);
        const ta = heading(sub, tt) + (rand() < 0.5 ? -1 : 1) * (0.5 + rand() * 0.5);
        const twig = shoot(q, ta, 40 + rand() * 50, (rand() - 0.5) * 0.6);
        g.wood.push(limb(twig, Math.max(3, w * 0.4), 1.2, rand, 4));
        const te = at(twig, 1);
        clump(te[0], te[1], 6, 26, 26);
      }
    }
    // The arch carries its leaves all along its outer half, thickest at the end.
    if (L.canopy) {
      for (let t = 0.5; t <= 1.001; t += 0.08) {
        const p = at(L.c, t);
        clump(p[0], p[1] - 14, Math.round(7 + t * 10), 34 + t * 30, 28);
      }
    }
  }
  return g;
}

/** Undergrowth rising from the bottom of a w x h box: a mound of low leaves, a few tall stalks
 * with broad leaves, and blades of grass. By default it's densest and tallest at its outer (left)
 * edge, for a corner; `even` spreads it the whole way along, for a band across the bottom, and
 * `dip` lowers it towards the middle (0 none, 1 flat there). */
export function undergrowth(
  seed: number,
  w = 600,
  h = 360,
  { mound = 50, stalks = 3, blades = 16, even = false, dip = 0 } = {},
): Growth {
  const rand = seeded(seed);
  const broad = shapes(rand, 4, 80, [0.3, 0.42], true);
  const blade = shapes(rand, 2, 80, [0.06, 0.08], false);
  const g: Growth = { wood: [], grain: [], lit: [], shapes: [...broad, ...blade], leaves: [] };
  const put = (x: number, y: number, angle: number, length: number, k: number) =>
    g.leaves.push({ x: r1(x), y: r1(y), angle: r0(angle), s: r2(length / 80), k, tone: Math.floor(rand() * 3) });
  const anyBroad = () => Math.floor(rand() * broad.length);
  // How much lower it grows here (0 to 1 across), for a band that dips in the middle.
  const low = (x: number) => 1 - dip * Math.exp(-Math.pow((x / w - 0.5) / 0.2, 2));

  for (let i = 0; i < mound; i++) {
    if (even) {
      const x = rand() * w;
      const y = h - rand() * h * 0.22 * low(x);
      put(x, y, -90 + (rand() - 0.5) * 120, (45 + rand() * 55) * low(x), anyBroad());
      continue;
    }
    const x = Math.pow(rand(), 1.5) * w;
    const out = x / w;
    const y = h - rand() * h * 0.3 * (1 - out * 0.6);
    put(x, y, -90 + (rand() - 0.5) * 130 + (out - 0.3) * 40, (50 + rand() * 60) * (1.15 - out * 0.55), anyBroad());
  }

  for (let k = 0; k < stalks; k++) {
    const x0 = even ? ((k + 0.2 + rand() * 0.6) / stalks) * w : (0.06 + rand() * 0.5) * w;
    const reach = even ? low(x0) : 1;
    const top = h - (h - h * (0.04 + rand() * 0.32)) * reach;
    const lean = (rand() - (even ? 0.5 : 0.35)) * 110;
    const c: Curve = [
      [x0, h],
      [x0 + lean * 0.2, h - (h - top) * 0.3],
      [x0 + lean * 0.7, top + 60 * reach],
      [x0 + lean, top],
    ];
    g.wood.push(limb(c, 8, 2, rand, 8));
    for (let i = 0; i < 6; i++) {
      const t = Math.min(1, 0.3 + i * 0.12);
      const [x, y] = at(c, t);
      const a = (heading(c, t) * 180) / Math.PI + (i % 2 ? 1 : -1) * (40 + rand() * 35);
      put(x, y, a, (75 + rand() * 50) * (1 - t * 0.3) * Math.max(0.5, reach), anyBroad());
    }
  }

  for (let b = 0; b < blades; b++) {
    const x = even ? rand() * w : Math.pow(rand(), 1.2) * w * 0.85;
    const L = (60 + rand() * 100) * (even ? low(x) : 1);
    put(x, h + 4, -90 + (rand() - 0.5) * 50, L, broad.length + Math.floor(rand() * blade.length));
  }
  return g;
}

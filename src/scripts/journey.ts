// His philosophy as a journey (Philosophy.astro): three stars, Learn, Create and Discover, joined
// into one course. The course ahead is a faint dashed line from the start; as you scroll through
// it, a line of Selection Blue draws from star to star, and each stage lights as the line reaches
// it. Past the last star the course carries on and fades: there's always a next thing to learn.
// Once it's all drawn, a spark travels the whole course every few seconds while it's on screen.
//
// Only transforms and opacity move (each leg is a line scaled along its length); under Reduce
// Motion it's all drawn and lit, and nothing travels.

import { clamp, onScrollFrame, prefersReducedMotion } from './frame';

interface Point {
  x: number;
  y: number;
}

// Where each leg draws, over the scroll through the course (0 to 1), and when each stage lights.
const LEGS: [number, number][] = [
  [0.1, 0.44],
  [0.5, 0.84],
  [0.88, 1],
];
const LIGHTS = [0.04, 0.44, 0.84];
// A leg starts and stops just clear of a star, so the star's middle stays dark until it's lit.
const CLEAR = 10;

export function runJourney(root: HTMLElement) {
  const map = root.querySelector<HTMLElement>('[data-journey-map]');
  const stages = Array.from(root.querySelectorAll<HTMLElement>('[data-stage]'));
  const stars = stages.map((s) => s.querySelector<HTMLElement>('[data-star]'));
  const legs = Array.from(root.querySelectorAll<HTMLElement>('[data-leg]'));
  const fills = legs.map((l) => l.querySelector<HTMLElement>('[data-fill]'));
  const spark = root.querySelector<HTMLElement>('[data-spark]');
  if (!map || stars.some((s) => !s) || legs.length !== 3) return;
  const reduce = prefersReducedMotion();

  // The course: the three stars, then a point beyond the last, along its leg (rising on a wide
  // screen, straight down when the stages are stacked).
  let course: Point[] = [];
  let lengths: number[] = [];
  const layout = () => {
    const m = map.getBoundingClientRect();
    course = stars.map((s) => {
      const r = s!.getBoundingClientRect();
      return { x: r.left + r.width / 2 - m.left, y: r.top + r.height / 2 - m.top };
    });
    const [a, b] = [course[1], course[2]];
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const len = Math.hypot(dx, dy) || 1;
    const beyond = Math.min(len * 0.55, 230);
    course[3] = { x: b.x + (dx / len) * beyond, y: b.y + (dy / len) * beyond };

    lengths = legs.map((leg, i) => {
      const p = course[i];
      const q = course[i + 1];
      const full = Math.hypot(q.x - p.x, q.y - p.y);
      const ux = (q.x - p.x) / (full || 1);
      const uy = (q.y - p.y) / (full || 1);
      // The last leg leaves its star but runs on to nothing.
      const drawn = Math.max(0, full - CLEAR * (i < 2 ? 2 : 1));
      leg.style.left = `${(p.x + ux * CLEAR).toFixed(1)}px`;
      leg.style.top = `${(p.y + uy * CLEAR).toFixed(1)}px`;
      leg.style.width = `${drawn.toFixed(1)}px`;
      leg.style.rotate = `${Math.atan2(q.y - p.y, q.x - p.x).toFixed(4)}rad`;
      return full;
    });
  };

  let drawn = false;
  const render = () => {
    const vh = window.innerHeight;
    const r = map.getBoundingClientRect();
    const p = reduce ? 1 : clamp((vh * 0.82 - r.top) / (r.height + vh * 0.12));
    fills.forEach((f, i) => {
      const [a, b] = LEGS[i];
      if (f) f.style.transform = `scaleX(${clamp((p - a) / (b - a)).toFixed(4)})`;
    });
    stages.forEach((s, i) => s.classList.toggle('is-lit', p >= LIGHTS[i]));
    drawn = p >= 1;
    root.classList.toggle('is-drawn', drawn);
    if (drawn) travel();
  };

  // The spark: along the course in 5.2s, easing in and out, fading in at the first star and out
  // as it runs on past the last; then 2.2s of rest. Only while it's all drawn and on screen.
  let live = false;
  let frame = 0;
  const TRAVEL = 5.2;
  const CYCLE = TRAVEL + 2.2;
  const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const at = (d: number): Point => {
    let left = d;
    for (let i = 0; i < 3; i++) {
      if (left <= lengths[i] || i === 2) {
        const k = lengths[i] ? Math.min(1, left / lengths[i]) : 0;
        return { x: course[i].x + (course[i + 1].x - course[i].x) * k, y: course[i].y + (course[i + 1].y - course[i].y) * k };
      }
      left -= lengths[i];
    }
    return course[3];
  };
  const tick = (ms: number) => {
    frame = 0;
    if (!spark || !live || !drawn || document.hidden) {
      if (spark) spark.style.opacity = '0';
      return;
    }
    const total = lengths.reduce((a, b) => a + b, 0);
    const t = ((ms / 1000) % CYCLE) / TRAVEL;
    if (t > 1) {
      spark.style.opacity = '0';
    } else {
      const pt = at(ease(t) * total);
      spark.style.transform = `translate3d(${pt.x.toFixed(1)}px, ${pt.y.toFixed(1)}px, 0)`;
      spark.style.opacity = Math.min(1, t / 0.06, (1 - t) / 0.22).toFixed(3);
    }
    frame = requestAnimationFrame(tick);
  };
  function travel() {
    if (!reduce && !frame && live) frame = requestAnimationFrame(tick);
  }

  new IntersectionObserver(
    ([e]) => {
      live = e.isIntersecting;
      root.classList.toggle('is-live', live);
      if (live && drawn) travel();
    },
    { rootMargin: '10% 0px' },
  ).observe(root);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && drawn) travel();
  });

  layout();
  onScrollFrame(render, { onResize: layout });
}

// His philosophy as one course (Philosophy.astro): Learn, Create, Discover, a stop each on one
// line (across a wide screen, down the left of a narrow one). The line shows faintly from the
// start; as you scroll through it, it draws in Selection Blue from the first stop to the last,
// each stop lighting as the line reaches it. Once it's all drawn, a spark runs its length every
// few seconds while it's on screen.
//
// Only transforms and opacity move (the line is scaled along its length); under Reduce Motion
// it's all drawn and lit, and nothing runs.

import { clamp, onScrollFrame, prefersReducedMotion } from './frame';

export function runJourney(root: HTMLElement) {
  const map = root.querySelector<HTMLElement>('[data-journey-map]');
  const course = root.querySelector<HTMLElement>('[data-course]');
  const fill = root.querySelector<HTMLElement>('[data-fill]');
  const spark = root.querySelector<HTMLElement>('[data-spark]');
  const stages = Array.from(root.querySelectorAll<HTMLElement>('[data-stage]'));
  const nodes = stages.map((s) => s.querySelector<HTMLElement>('[data-node]'));
  if (!map || !course || !fill || nodes.some((n) => !n) || nodes.length < 2) return;
  const reduce = prefersReducedMotion();

  // The line runs from the first stop's middle to the last's; where along it each stop is.
  let across = true;
  let length = 1;
  let at: number[] = [];
  const layout = () => {
    const m = map.getBoundingClientRect();
    const pts = nodes.map((n) => {
      const r = n!.getBoundingClientRect();
      return { x: r.left + r.width / 2 - m.left, y: r.top + r.height / 2 - m.top };
    });
    const a = pts[0];
    const b = pts[pts.length - 1];
    across = Math.abs(b.x - a.x) >= Math.abs(b.y - a.y);
    length = Math.max(1, across ? b.x - a.x : b.y - a.y);
    course.classList.toggle('is-down', !across);
    course.style.left = `${a.x}px`;
    course.style.top = `${a.y}px`;
    course.style.width = across ? `${length}px` : '0px';
    course.style.height = across ? '0px' : `${length}px`;
    at = pts.map((p) => (across ? p.x - a.x : p.y - a.y) / length);
  };

  let drawn = false;
  const render = () => {
    const vh = window.innerHeight;
    const r = map.getBoundingClientRect();
    const p = reduce ? 1 : clamp((vh * 0.85 - r.top) / (r.height + vh * 0.1));
    fill.style.transform = across ? `scaleX(${p.toFixed(4)})` : `scaleY(${p.toFixed(4)})`;
    stages.forEach((s, i) => s.classList.toggle('is-lit', p >= Math.max(0.02, at[i] - 0.004)));
    drawn = p >= 1;
    root.classList.toggle('is-drawn', drawn);
    if (drawn) run();
  };

  // The spark: the line's length in 2.6s, easing in and out, then 1.8s of rest.
  let live = false;
  let frame = 0;
  const RUN = 2.6;
  const CYCLE = RUN + 1.8;
  const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const tick = (ms: number) => {
    frame = 0;
    if (!spark || !live || !drawn || document.hidden) {
      if (spark) spark.style.opacity = '0';
      return;
    }
    const t = ((ms / 1000) % CYCLE) / RUN;
    if (t > 1) {
      spark.style.opacity = '0';
    } else {
      const d = ease(t) * length;
      spark.style.transform = across ? `translate3d(${d.toFixed(1)}px, 0, 0)` : `translate3d(0, ${d.toFixed(1)}px, 0)`;
      spark.style.opacity = Math.min(1, t / 0.08, (1 - t) / 0.12).toFixed(3);
    }
    frame = requestAnimationFrame(tick);
  };
  function run() {
    if (!reduce && !frame && live) frame = requestAnimationFrame(tick);
  }

  new IntersectionObserver(
    ([e]) => {
      live = e.isIntersecting;
      root.classList.toggle('is-live', live);
      if (live && drawn) run();
    },
    { rootMargin: '10% 0px' },
  ).observe(root);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && drawn) run();
  });

  layout();
  onScrollFrame(render, { onResize: layout });
}

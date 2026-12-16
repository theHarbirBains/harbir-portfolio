// The night sky behind the whole site (NightSky.astro): specks of light floating everywhere,
// each drifting on its own slow, wandering heading, twinkling as it goes, and wrapping round the
// screen's edges so there are always some on it. The nearer ones are a little larger, brighter and
// quicker, and move further as you scroll, so the page passes through them.
//
// It rests while it can't be seen: under the opening forest (until that starts to fade, which it
// checks for each frame), and while the tab is hidden. Under Reduce Motion it's drawn once, still.

import { prefersReducedMotion } from './frame';

interface Speck {
  x: number;
  y: number;
  /** Nearness, 0.3 (far) to 1 (near): size, brightness, pace and how far it moves with the page. */
  near: number;
  heading: number;
  turn: number;
  turnAt: number;
  alpha: number;
  twinkle: number;
  twinkleAt: number;
}

const TAU = Math.PI * 2;

export function runSky(canvas: HTMLCanvasElement, sky: HTMLElement) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const reduce = prefersReducedMotion();
  const forest = document.querySelector<HTMLElement>('[data-bg]');

  // One soft speck, drawn once, then stamped for every speck at its own size.
  const sprite = document.createElement('canvas');
  sprite.width = sprite.height = 64;
  const s = sprite.getContext('2d')!;
  const g = s.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, 'rgba(236, 241, 255, 1)');
  g.addColorStop(0.12, 'rgba(226, 233, 255, 0.95)');
  g.addColorStop(0.3, 'rgba(206, 218, 255, 0.28)');
  g.addColorStop(1, 'rgba(190, 205, 255, 0)');
  s.fillStyle = g;
  s.fillRect(0, 0, 64, 64);

  let w = 1;
  let h = 1;
  let dpr = 1;
  let specks: Speck[] = [];

  const make = (): Speck => {
    const near = 0.3 + Math.random() * 0.7;
    return {
      x: Math.random() * w,
      y: Math.random() * h,
      near,
      heading: Math.random() * TAU,
      turn: 0.12 + Math.random() * 0.3,
      turnAt: Math.random() * TAU,
      alpha: 0.35 + near * 0.5 + Math.random() * 0.15,
      // About one in five twinkles deeply; the rest only shimmer.
      twinkle: Math.random() < 0.2 ? 0.75 : 0.25,
      twinkleAt: Math.random() * TAU,
    };
  };

  const size = () => {
    const nw = window.innerWidth;
    const nh = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(nw * dpr);
    canvas.height = Math.round(nh * dpr);
    // Keep the specks where they were, in proportion; add or drop some to match the screen's size.
    for (const p of specks) {
      p.x *= nw / w;
      p.y *= nh / h;
    }
    w = nw;
    h = nh;
    const want = Math.max(28, Math.min(170, Math.round((w * h) / 9500)));
    while (specks.length < want) specks.push(make());
    specks.length = want;
  };

  const draw = (t: number) => {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    const lift = reduce ? 0 : window.scrollY;
    for (const p of specks) {
      // Wrapped onto the screen, after moving with the page by its nearness.
      const x = ((p.x % w) + w) % w;
      const y = (((p.y - lift * 0.05 * p.near) % h) + h) % h;
      const shimmer = 1 - p.twinkle * (0.5 + 0.5 * Math.sin(t * (0.6 + p.turn * 2) + p.twinkleAt));
      // A little brighter higher up, under the moon.
      ctx.globalAlpha = p.alpha * shimmer * (1 - 0.3 * (y / h));
      const d = 3 + p.near * 6;
      ctx.drawImage(sprite, x - d / 2, y - d / 2, d, d);
    }
    ctx.globalAlpha = 1;
  };

  const covered = () =>
    !!forest && forest.style.visibility !== 'hidden' && (forest.style.opacity === '' || Number(forest.style.opacity) >= 0.999);

  let last = 0;
  let frame = 0;
  const tick = (ms: number) => {
    frame = 0;
    // A hidden tab gets no frames at all; it starts again as the tab comes back.
    if (document.hidden) return;
    frame = requestAnimationFrame(tick);
    // Under the forest it only looks, each frame, for the forest to begin fading.
    const on = !covered();
    sky.classList.toggle('is-resting', !on);
    if (!on) {
      last = 0;
      return;
    }
    const dt = last ? Math.min(0.05, (ms - last) / 1000) : 0;
    last = ms;
    const t = ms / 1000;
    for (const p of specks) {
      // Each wanders: its heading turns one way, then the other, never quite repeating.
      p.heading += Math.sin(t * p.turn + p.turnAt) * 0.35 * dt;
      const pace = 5 + p.near * 11;
      p.x += Math.cos(p.heading) * pace * dt;
      p.y += Math.sin(p.heading) * pace * dt - 2 * p.near * dt;
    }
    draw(t);
  };
  const go = () => {
    if (!frame) frame = requestAnimationFrame(tick);
  };

  size();
  if (reduce) {
    draw(0);
    window.addEventListener('resize', () => {
      size();
      draw(0);
    });
    return;
  }
  window.addEventListener('resize', size);
  document.addEventListener('visibilitychange', go);
  go();
}

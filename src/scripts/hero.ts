// The opening page as it scrolls away: his sunset (its clouds moving), he on the right, his name
// and who he is on the left, his links in the bottom left; the bar on top (warmed to the sunset
// while it shows: PillNav). His name blurs in a letter at a time as the page arrives (the CSS).
// As you scroll, by share of the screen scrolled:
//   0.00-0.45  his name, who he is and his links fade (by 0.32 on a phone, where they pass over him)
//   he stays, carried down into About's photo (scripts/arrive.ts), or, under Reduce Motion, fades from
//              0.05 to 0.75
//   0.05-0.75  his sunset fades, moving slower than he does and easing in closer, and leaves the
//              site's night sky behind it (NightSky.astro)
// With a mouse, the sunset and he shift against the cursor by depth. Under Reduce Motion nothing
// travels: things only fade.

import { clamp, onScrollFrame, prefersReducedMotion } from './frame';
import { runClouds } from './clouds';

const hero = document.querySelector<HTMLElement>('[data-hero]');
const stage = hero?.querySelector<HTMLElement>('[data-stage]');
if (stage) run(stage);

function run(stage: HTMLElement) {
  const reduce = prefersReducedMotion();
  const part = (name: string) => stage.querySelector<HTMLElement>(`[data-${name}]`);
  const me = part('me');
  const intro = part('intro');
  const bg = part('bg');
  const motes = part('motes');
  const links = part('hero-links');
  // The sunset's clouds move, while it can be seen (src/scripts/clouds.ts).
  const sunset = stage.querySelector<HTMLImageElement>('[data-sunset]');
  const clouds = stage.querySelector<HTMLCanvasElement>('[data-clouds]');
  if (sunset && clouds) void runClouds(clouds, sunset, () => !stage.classList.contains('ambient-off'));

  // The cursor, eased: -1 to 1 across the stage.
  let px = 0;
  let py = 0;
  let tx = 0;
  let ty = 0;
  let loop = 0;

  // A part this far gone, moved this far (and out of the way once it is).
  const put = (el: HTMLElement | null, gone: number, x: number, y: number, scale = 1) => {
    if (!el) return;
    el.style.opacity = (1 - gone).toFixed(3);
    el.style.visibility = gone >= 1 ? 'hidden' : '';
    if (!reduce) el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${scale.toFixed(4)})`;
  };

  const render = () => {
    const vh = stage.offsetHeight;
    const y = Math.max(0, -stage.getBoundingClientRect().top);
    const p = y / vh;
    const words = clamp(p / (stage.offsetWidth < 640 ? 0.32 : 0.45));
    const away = clamp((p - 0.05) / 0.7);
    // Deeper means slower: the sunset's carried back down by a share of the scroll.
    put(intro, words, -px * 4, -py * 3);
    put(links, words, 0, 0);
    if (reduce) put(me, away, 0, 0);
    else if (me) me.style.transform = `translate3d(${(-px * 8).toFixed(1)}px, ${(-py * 5).toFixed(1)}px, 0)`;
    put(bg, away, -px * 12, -py * 8 + y * 0.3, 1 + away * 0.06);
    if (motes) motes.style.opacity = (1 - away).toFixed(3);
    // Once it's all gone, the fireflies and the clouds rest.
    stage.classList.toggle('ambient-off', away >= 1);
  };

  const step = () => {
    loop = 0;
    px += (tx - px) * 0.09;
    py += (ty - py) * 0.09;
    render();
    if (Math.abs(tx - px) > 0.002 || Math.abs(ty - py) > 0.002) loop = requestAnimationFrame(step);
  };
  const follow = () => {
    if (!loop) loop = requestAnimationFrame(step);
  };
  if (!reduce && matchMedia('(hover: hover) and (pointer: fine)').matches) {
    stage.addEventListener('pointermove', (e) => {
      const r = stage.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width) * 2 - 1;
      ty = ((e.clientY - r.top) / r.height) * 2 - 1;
      follow();
    });
    stage.addEventListener('pointerleave', () => {
      tx = 0;
      ty = 0;
      follow();
    });
  }

  onScrollFrame(render);
}

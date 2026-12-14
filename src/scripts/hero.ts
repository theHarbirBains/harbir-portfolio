// The opening page, scroll by scroll. The stage is held in place for a runway of scroll:
//   0.00-0.28  him in the waistcoat (low on the left) sinks back into the undergrowth and goes
//   0.00-0.36  he steps back and up, from filling the screen to standing above his name
//   0.12-0.44  his name blurs in below him, a letter at a time
//   0.40-0.48  its selection frame draws around it
//   0.40-0.52  he fades away completely (the trees and undergrowth have parted)
//   0.42-0.82  his words, what to do, then the prints in his place, then the Progresso sticker
// then the stage lets go, and his words fade as they scroll away. Meanwhile the night's layers
// sink at their own pace, and with a mouse every layer shifts against the cursor by its depth.
// Under Reduce Motion nothing travels: he stands at his final size and things only fade.

import { clamp, onScrollFrame, prefersReducedMotion } from './frame';

const hero = document.querySelector<HTMLElement>('[data-hero]');
const stage = hero?.querySelector<HTMLElement>('[data-stage]');
if (hero && stage) run(hero, stage);

function run(hero: HTMLElement, stage: HTMLElement) {
  const reduce = prefersReducedMotion();
  const q = <T extends HTMLElement>(s: string) => Array.from(stage.querySelectorAll<T>(s));
  const me = stage.querySelector<HTMLElement>('[data-me]');
  const vest = stage.querySelector<HTMLElement>('[data-vest]');
  const words = stage.querySelector<HTMLElement>('[data-words]');
  const name = stage.querySelector<HTMLElement>('[data-name]');
  const cue = stage.querySelector<HTMLElement>('[data-cue]');
  const scene = stage.querySelector<HTMLElement>('[data-scene]');
  const chars = q('[data-ch]');
  const caps = q('[data-cap]');
  const layers = q('[data-parallax]');
  const leaves = q('[data-leaves]');
  if (!me || !words || !name) return;

  const ease = (t: number) => 1 - Math.pow(1 - t, 3);
  const smooth = (t: number) => t * t * (3 - 2 * t);

  // Where he ends up: his head clear of the bar above (the nav, where it's at the top), his feet
  // clear of his name, with a little air at both ends.
  let vh = 1;
  let runway = 1;
  let small = 0.5;
  let drop = 0;
  // Before you scroll he stands a little right of centre, making room for him in the waistcoat.
  let aside = 0;
  const measure = () => {
    vh = stage.offsetHeight;
    aside = window.innerWidth * (window.innerWidth >= 980 ? 0.06 : 0.12);
    runway = Math.max(1, hero.offsetHeight - vh);
    const nav = document.querySelector<HTMLElement>('[data-pnav]')?.getBoundingClientRect();
    const clear = nav && nav.top < vh / 2 ? nav.bottom + 18 : 64;
    const top = Math.max(me.offsetTop, clear);
    const gap = Math.max(14, vh * 0.022);
    small = clamp((words.offsetTop - gap - top) / me.offsetHeight, 0.2, 1);
    drop = top - me.offsetTop;
  };

  // The cursor, eased: -1 to 1 across the stage.
  let px = 0;
  let py = 0;
  let tx = 0;
  let ty = 0;
  let loop = 0;

  const render = () => {
    const y = -hero.getBoundingClientRect().top;
    const p = clamp(y / runway);
    const past = Math.max(0, y - runway);

    if (cue) cue.style.opacity = (1 - clamp(p / 0.05)).toFixed(3);

    // Him: steps back over his name, then fades away completely before the prints take his place.
    const back = reduce ? 1 : ease(clamp(p / 0.36));
    const s = 1 + (small - 1) * back;
    const dim = clamp((p - 0.4) / 0.12);
    const lift = reduce ? 0 : -dim * vh * 0.04;
    const x = reduce ? 0 : aside * (1 - back);
    me.style.transform = `translate3d(${(x - px * 8).toFixed(1)}px, ${(drop * back + lift - py * 5).toFixed(1)}px, 0) scale(${s.toFixed(4)})`;
    me.style.opacity = (1 - dim).toFixed(3);
    me.style.visibility = dim >= 1 ? 'hidden' : '';

    // Him in the waistcoat: sinks back into the undergrowth as soon as you scroll.
    if (vest) {
      const go = ease(clamp(p / 0.28));
      vest.style.opacity = (1 - go).toFixed(3);
      vest.style.visibility = go >= 1 ? 'hidden' : '';
      if (!reduce) {
        vest.style.transform = `translate3d(${(-px * 14).toFixed(1)}px, ${(go * vh * 0.16 - py * 8).toFixed(1)}px, 0) scale(${(1 - go * 0.04).toFixed(4)})`;
      }
    }

    // His name, a letter at a time: out of a blur, up into place.
    chars.forEach((c, i) => {
      const e = ease(clamp((p - (0.12 + i * 0.017)) / 0.13));
      c.style.opacity = e.toFixed(3);
      if (reduce) return;
      c.style.filter = e < 1 ? `blur(${((1 - e) * 12).toFixed(2)}px)` : '';
      c.style.transform = e < 1 ? `translate3d(0, ${((1 - e) * 0.32).toFixed(3)}em, 0)` : '';
    });
    name.style.setProperty('--frame-o', clamp((p - 0.4) / 0.08).toFixed(3));

    // His words, then what to do, then the sticker; once the stage lets go, they fade as they leave.
    const exit = 1 - clamp(past / (vh * 0.55));
    caps.forEach((c, i) => {
      const e = ease(clamp((p - (0.42 + i * 0.055)) / 0.12));
      c.style.opacity = (words.contains(c) ? e : e * exit).toFixed(3);
      if (reduce) return;
      c.style.filter = e < 1 ? `blur(${((1 - e) * 6).toFixed(2)}px)` : '';
      c.style.transform = `translate3d(${(-px * 4).toFixed(1)}px, ${((1 - e) * 18 - py * 3).toFixed(1)}px, 0)`;
    });

    words.style.opacity = exit.toFixed(3);

    // The night: each layer sinks at its own pace and shifts against the cursor by its depth;
    // once the stage lets go, it dims away with everything else.
    if (scene) scene.style.opacity = (1 - (1 - exit) * 0.65).toFixed(3);
    // (On a narrow screen the moon barely sets: there it would pass behind him.)
    const narrow = window.innerWidth < 980;
    for (const l of layers) {
      const f = Number(l.dataset.parallax);
      const pin = narrow && l.classList.contains('night__moon') ? 0.05 : 0.18;
      const sink = reduce ? 0 : Math.min(y, runway) * f * pin + past * f * 0.4;
      const depth = (1 - f) * 18;
      l.style.transform = `translate3d(${(-px * depth).toFixed(1)}px, ${(sink - py * depth * 0.6).toFixed(1)}px, 0)`;
    }

    // The trees and undergrowth part as he steps back, tucking into their corners and edges;
    // nearest, furthest.
    const part = smooth(clamp(p / 0.45));
    const w = window.innerWidth;
    for (const l of leaves) {
      const dx = Number(l.dataset.dx);
      const dy = Number(l.dataset.dy);
      const depth = Number(l.dataset.depth ?? 1);
      if (reduce) {
        l.style.opacity = (1 - part).toFixed(3);
        continue;
      }
      // Each travels at least most of its own width, so a big tree on a narrow screen still clears.
      const reach = Math.max(w * 0.3, l.offsetWidth * 0.75);
      const x = dx * part * reach * depth - px * 26 * depth;
      const yy = dy * part * vh * 0.3 * depth - py * 16 * depth;
      l.style.transform =
        `translate3d(${x.toFixed(1)}px, ${yy.toFixed(1)}px, 0) ` +
        `rotate(${(dx * (dy || 0.5) * part * 9).toFixed(2)}deg) scale(${(1 + part * 0.16 * depth).toFixed(3)})`;
    }

    // Once the stage has gone, the stars rest.
    scene?.classList.toggle('is-away', hero.getBoundingClientRect().bottom < 0);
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

  // Tabbing into his words before they've arrived brings them in, rather than focusing the unseen.
  words.addEventListener('focusin', () => {
    const y = -hero.getBoundingClientRect().top;
    if (y < runway * 0.66) window.scrollTo({ top: hero.offsetTop + runway * 0.7, behavior: reduce ? 'auto' : 'smooth' });
  });

  measure();
  onScrollFrame(render, { onResize: measure });
}

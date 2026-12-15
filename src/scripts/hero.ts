// The opening page, scroll by scroll. The stage is held in place for a runway of scroll:
//   0.00-0.36  he steps back and up, from filling the screen to standing above his name
//   0.12-0.44  his name blurs in below him, a letter at a time
//   0.40-0.48  its selection frame draws around it
//   0.40-0.52  he fades away completely (the trees and undergrowth have parted)
//   0.42-0.75  his words, what to do, then the prints in his place
// then the stage lets go, and his words fade as they scroll away. His forest and its glowing
// sphere fade away over the first stretch, the forest easing in closer as it goes; with a mouse,
// the forest, the sphere and he shift against the cursor by their depth.
// Under Reduce Motion nothing travels: he stands at his final size and things only fade.

import { clamp, onScrollFrame, prefersReducedMotion } from './frame';
import { runOrbs } from './orbs';

const hero = document.querySelector<HTMLElement>('[data-hero]');
const stage = hero?.querySelector<HTMLElement>('[data-stage]');
if (hero && stage) run(hero, stage);

function run(hero: HTMLElement, stage: HTMLElement) {
  const reduce = prefersReducedMotion();
  const q = <T extends HTMLElement>(s: string) => Array.from(stage.querySelectorAll<T>(s));
  const me = stage.querySelector<HTMLElement>('[data-me]');
  const words = stage.querySelector<HTMLElement>('[data-words]');
  const name = stage.querySelector<HTMLElement>('[data-name]');
  const cue = stage.querySelector<HTMLElement>('[data-cue]');
  const bg = stage.querySelector<HTMLElement>('[data-bg]');
  const orbs = Array.from(stage.querySelectorAll<HTMLElement>('[data-orb]'));
  const motes = stage.querySelector<HTMLElement>('[data-motes]');
  const chars = q('[data-ch]');
  const caps = q('[data-cap]');
  if (!me || !words || !name) return;
  // What's inside each orb moves, the glass holding still (src/scripts/orbs.ts).
  runOrbs(stage);

  const ease = (t: number) => 1 - Math.pow(1 - t, 3);

  // Where he ends up: his head clear of the bar above (the nav, where it's at the top), his feet
  // clear of his name, with a little air at both ends.
  let vh = 1;
  let runway = 1;
  let small = 0.5;
  let drop = 0;
  // On a narrow screen, before you scroll, he stands a little left so his whole head shows.
  let aside = 0;
  const measure = () => {
    vh = stage.offsetHeight;
    aside = window.innerWidth < 980 ? -me.offsetWidth * 0.11 : 0;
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


    // His name, a letter at a time: out of a blur, up into place.
    chars.forEach((c, i) => {
      const e = ease(clamp((p - (0.12 + i * 0.017)) / 0.13));
      c.style.opacity = e.toFixed(3);
      if (reduce) return;
      c.style.filter = e < 1 ? `blur(${((1 - e) * 12).toFixed(2)}px)` : '';
      c.style.transform = e < 1 ? `translate3d(0, ${((1 - e) * 0.32).toFixed(3)}em, 0)` : '';
    });
    name.style.setProperty('--frame-o', clamp((p - 0.4) / 0.08).toFixed(3));

    // His words, then what to do, then the prints; once the stage lets go, they fade as they leave.
    const exit = 1 - clamp(past / (vh * 0.55));
    caps.forEach((c, i) => {
      const e = ease(clamp((p - (0.42 + i * 0.055)) / 0.12));
      c.style.opacity = (words.contains(c) ? e : e * exit).toFixed(3);
      if (reduce) return;
      c.style.filter = e < 1 ? `blur(${((1 - e) * 6).toFixed(2)}px)` : '';
      c.style.transform = `translate3d(${(-px * 4).toFixed(1)}px, ${((1 - e) * 18 - py * 3).toFixed(1)}px, 0)`;
    });

    words.style.opacity = exit.toFixed(3);

    // His forest and its sphere: gone over the first stretch of scrolling, the forest easing in
    // a little closer as it fades, the sphere rising away.
    const away = ease(clamp(p / 0.35));
    if (bg) {
      bg.style.opacity = (1 - away).toFixed(3);
      bg.style.visibility = away >= 1 ? 'hidden' : '';
      if (!reduce) {
        bg.style.transform = `translate3d(${(-px * 12).toFixed(1)}px, ${(-py * 8).toFixed(1)}px, 0) scale(${(1 + away * 0.08).toFixed(4)})`;
      }
    }
    // The orbs and fireflies go with it, each orb rising away by its depth (nearer, further), and
    // their wandering rests once they're gone.
    const gone = ease(clamp(p / 0.28));
    for (const o of orbs) {
      const d = Number(o.dataset.depth ?? 1);
      o.style.opacity = (1 - gone).toFixed(3);
      o.style.visibility = gone >= 1 ? 'hidden' : '';
      if (!reduce) {
        o.style.transform = `translate3d(${(-px * 26 * d).toFixed(1)}px, ${(-gone * vh * 0.12 * d - py * 16 * d).toFixed(1)}px, 0)`;
      }
    }
    if (motes) motes.style.opacity = (1 - gone).toFixed(3);
    stage.classList.toggle('orbs-off', gone >= 1 || hero.getBoundingClientRect().bottom < 0);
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

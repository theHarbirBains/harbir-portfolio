// The opening page, scroll by scroll. Before you scroll it's a full-screen hero: his sunset (its
// clouds moving), he on the right, and on the left his name with a few words on who he is; the bar
// is on top (warmed to the sunset while it shows: PillNav). His name blurs in a letter at a time as the page arrives (the CSS).
// The stage is held in place for a runway of scroll:
//   0.00-0.15  the words under his name fade away, and his links in the bottom left sink away
//   0.00-0.30  he fades and drifts away to the right
//   0.00-0.36  his name glides from the left into its place in the middle, growing as it goes
//   0.40-0.48  its selection frame draws around it
//   0.42-0.87  his statement a line at a time, then the prints, where he stood before
// then the stage lets go, and his words fade as they scroll away. His sunset fades away over the
// first stretch, easing in closer as it goes, and leaves the site's night sky behind it
// (NightSky.astro). With a mouse, the sunset and he shift against the cursor by depth.
// Under Reduce Motion nothing travels: things fade, and his name moves to its place at once.

import { clamp, onScrollFrame, prefersReducedMotion } from './frame';
import { runClouds } from './clouds';

const hero = document.querySelector<HTMLElement>('[data-hero]');
const stage = hero?.querySelector<HTMLElement>('[data-stage]');
if (hero && stage) run(hero, stage);

function run(hero: HTMLElement, stage: HTMLElement) {
  const reduce = prefersReducedMotion();
  const q = <T extends HTMLElement>(s: string) => Array.from(stage.querySelectorAll<T>(s));
  const me = stage.querySelector<HTMLElement>('[data-me]');
  const words = stage.querySelector<HTMLElement>('[data-words]');
  const name = stage.querySelector<HTMLElement>('[data-name]');
  const intro = stage.querySelector<HTMLElement>('[data-intro]');
  const bg = stage.querySelector<HTMLElement>('[data-bg]');
  const motes = stage.querySelector<HTMLElement>('[data-motes]');
  const fog = stage.querySelector<HTMLElement>('[data-fog]');
  const links = stage.querySelector<HTMLElement>('[data-hero-links]');
  const caps = q('[data-cap]');
  if (!me || !words || !name || !intro) return;
  // The sunset's clouds move, while it can be seen (src/scripts/clouds.ts).
  const sunset = stage.querySelector<HTMLImageElement>('[data-sunset]');
  const clouds = stage.querySelector<HTMLCanvasElement>('[data-clouds]');
  if (sunset && clouds) void runClouds(clouds, sunset, () => !stage.classList.contains('ambient-off'));

  const ease = (t: number) => 1 - Math.pow(1 - t, 3);

  // Where his name starts: the left column, just over the words under it, as wide as the column
  // allows; from there it goes to its place over his words (where the page lays it out).
  let vw = 1;
  let vh = 1;
  let runway = 1;
  let fromX = 0;
  let fromY = 0;
  let fromScale = 1;
  const measure = () => {
    vw = stage.offsetWidth;
    vh = stage.offsetHeight;
    runway = Math.max(1, hero.offsetHeight - vh);
    const left = words.offsetLeft + name.offsetLeft;
    const top = words.offsetTop + name.offsetTop;
    // A wide screen, or a phone on its side (Hero.astro lays both out the same way).
    const wide = matchMedia('(min-width: 980px), (orientation: landscape) and (max-height: 520px)').matches;
    const room = wide ? Math.min(vw * 0.46, 760) : vw - intro.offsetLeft * 2;
    fromScale = clamp(room / Math.max(1, name.offsetWidth), 0.4, 1.1);
    const gap = Math.max(10, vh * 0.016);
    fromX = intro.offsetLeft - left;
    fromY = intro.offsetTop - gap - name.offsetHeight * fromScale - top;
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

    // Him: on the right, fading and drifting away as the page moves on.
    const leave = ease(clamp(p / 0.3));
    const drift = reduce ? 0 : leave;
    me.style.transform = `translate3d(${(-px * 8 + drift * vw * 0.05).toFixed(1)}px, ${(drift * vh * 0.03 - py * 5).toFixed(1)}px, 0) scale(${(1 - drift * 0.05).toFixed(4)})`;
    me.style.opacity = (1 - leave).toFixed(3);
    me.style.visibility = leave >= 1 ? 'hidden' : '';

    // The words under his name go first, upward.
    const fade = ease(clamp(p / 0.15));
    intro.style.opacity = (1 - fade).toFixed(3);
    intro.style.transform = reduce ? '' : `translate3d(${(-px * 4).toFixed(1)}px, ${(-fade * 24 - py * 3).toFixed(1)}px, 0)`;
    intro.style.visibility = fade >= 1 ? 'hidden' : '';
    // His links with them, sinking a little (HeroLinks.astro).
    if (links) {
      links.style.opacity = (1 - fade).toFixed(3);
      links.style.transform = reduce ? '' : `translate3d(0, ${(fade * 16).toFixed(1)}px, 0)`;
      links.style.visibility = fade >= 1 ? 'hidden' : '';
    }

    // His name: from the left column to its place in the middle (at once under Reduce Motion).
    const k = reduce ? (p < 0.3 ? 0 : 1) : ease(clamp(p / 0.36));
    const s = fromScale + (1 - fromScale) * k;
    name.style.transform = `translate3d(${(fromX * (1 - k)).toFixed(1)}px, ${(fromY * (1 - k)).toFixed(1)}px, 0) scale(${s.toFixed(4)})`;
    name.style.setProperty('--frame-o', clamp((p - 0.4) / 0.08).toFixed(3));

    // His words, then the prints; once the stage lets go, they fade as they leave.
    const exit = 1 - clamp(past / (vh * 0.55));
    caps.forEach((c, i) => {
      const e = ease(clamp((p - (0.42 + i * 0.055)) / 0.12));
      c.style.opacity = (words.contains(c) ? e : e * exit).toFixed(3);
      c.style.visibility = e <= 0 ? 'hidden' : '';
      if (reduce) return;
      c.style.filter = e < 1 ? `blur(${((1 - e) * 6).toFixed(2)}px)` : '';
      c.style.transform = `translate3d(${(-px * 4).toFixed(1)}px, ${((1 - e) * 18 - py * 3).toFixed(1)}px, 0)`;
    });

    words.style.opacity = exit.toFixed(3);

    // His sunset: gone over the first stretch of scrolling, easing in a little closer as it fades.
    const away = ease(clamp(p / 0.35));
    if (bg) {
      bg.style.opacity = (1 - away).toFixed(3);
      bg.style.visibility = away >= 1 ? 'hidden' : '';
      // The ground goes with it, so the sky behind is clear to the bottom.
      if (fog) fog.style.opacity = (1 - away).toFixed(3);
      if (!reduce) {
        bg.style.transform = `translate3d(${(-px * 12).toFixed(1)}px, ${(-py * 8).toFixed(1)}px, 0) scale(${(1 + away * 0.08).toFixed(4)})`;
      }
    }
    // The fireflies go with it; once they're gone (or the page has moved on) they and the clouds
    // rest.
    const gone = ease(clamp(p / 0.28));
    if (motes) motes.style.opacity = (1 - gone).toFixed(3);
    stage.classList.toggle('ambient-off', gone >= 1 || hero.getBoundingClientRect().bottom < 0);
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


  measure();
  onScrollFrame(render, { onResize: measure });
}

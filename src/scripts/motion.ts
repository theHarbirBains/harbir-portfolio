// The page's scroll motion, after the reference video, in one requestAnimationFrame loop.
// Each step below has one job; only transforms and opacity move. Under Reduce Motion the
// lights, the index and the flip still work, and nothing travels.

import { clamp, onScrollFrame, prefersReducedMotion } from './frame';

const reduce = prefersReducedMotion();

const hero = document.querySelector<HTMLElement>('[data-hero]');
const heroName = hero?.querySelector<HTMLElement>('[data-depth="name"]');
const heroMe = hero?.querySelector<HTMLElement>('[data-depth="me"]');
const titles = Array.from(document.querySelectorAll<HTMLElement>('[data-chapter-title]'));
const slides = Array.from(document.querySelectorAll<HTMLElement>('[data-slide]'));
const rails = Array.from(document.querySelectorAll<HTMLElement>('[data-rail]'));
const stories = Array.from(document.querySelectorAll<HTMLElement>('[data-story]'));
const flips = Array.from(document.querySelectorAll<HTMLElement>('[data-flip]'));
const leafSpots = Array.from(document.querySelectorAll<HTMLElement>('[data-leaves]'));
const scene = hero?.querySelector<HTMLElement>('[data-scene]');
const sceneLayers = Array.from(scene?.querySelectorAll<HTMLElement>('[data-parallax]') ?? []);

// Each chapter index with its links, so one section is lit per index.
const indexes = Array.from(document.querySelectorAll<HTMLOListElement>('ol'))
  .map((ol) => Array.from(ol.querySelectorAll<HTMLAnchorElement>('[data-subnav]')))
  .filter((links) => links.length > 0);

/** Depth: the name drifts up faster than he does, so the hero has layers. */
function heroDepth() {
  if (!hero || !heroName || !heroMe) return;
  const r = hero.getBoundingClientRect();
  const p = clamp(-r.top / Math.max(1, r.height));
  heroName.style.transform = `translate3d(0, ${(-p * 160).toFixed(1)}px, 0) scale(${(1 - p * 0.08).toFixed(4)})`;
  heroName.style.opacity = (1 - p * 0.75).toFixed(3);
  heroMe.style.transform = `translate3d(0, ${(p * 60).toFixed(1)}px, 0) scale(${(1 + p * 0.05).toFixed(4)})`;
}

/** The night behind him: each layer sinks at its own pace as you scroll, the far ones slowest,
 * so the scene has depth, and the moon sets behind the ridge. */
function nightDepth() {
  if (!hero || !sceneLayers.length) return;
  const r = hero.getBoundingClientRect();
  const shift = Math.min(Math.max(0, -r.top), r.height);
  for (const l of sceneLayers) {
    l.style.transform = `translate3d(0, ${(shift * Number(l.dataset.parallax)).toFixed(1)}px, 0)`;
  }
}

/** Once the hero has scrolled away, its stars stop twinkling. */
function heroAway() {
  if (hero && scene) scene.classList.toggle('is-away', hero.getBoundingClientRect().bottom < 0);
}

/** The leaves part as you scroll: each cluster tucks away into its own corner or edge,
 * growing a little and turning as it goes; the front leaves travel further, for depth. */
function leaves() {
  if (!hero || !leafSpots.length) return;
  const r = hero.getBoundingClientRect();
  const p = clamp(-r.top / Math.max(1, r.height * 0.7));
  const e = p * p * (3 - 2 * p);
  const w = window.innerWidth;
  const h = window.innerHeight;
  for (const s of leafSpots) {
    const dx = Number(s.dataset.dx);
    const dy = Number(s.dataset.dy);
    const depth = Number(s.dataset.depth ?? 1);
    s.style.transform =
      `translate3d(${(dx * e * w * 0.3 * depth).toFixed(1)}px, ${(dy * e * h * 0.3 * depth).toFixed(1)}px, 0) ` +
      `rotate(${(dx * (dy || 0.5) * e * 9).toFixed(2)}deg) scale(${(1 + e * 0.16 * depth).toFixed(3)})`;
  }
}

/** Chapter titles grow into place as their chapter arrives, never past their column. */
function chapterTitles(vh: number) {
  for (const t of titles) {
    const p = clamp((vh * 0.92 - t.getBoundingClientRect().top) / (vh * 0.55));
    t.style.transform = `translate3d(0, ${((1 - p) * 56).toFixed(1)}px, 0) scale(${(0.9 + 0.1 * p).toFixed(4)})`;
    t.style.opacity = (0.2 + 0.8 * p).toFixed(3);
  }
}

/** A giant word slides across the screen while it passes. */
function slideWords(vh: number) {
  for (const s of slides) {
    const r = s.getBoundingClientRect();
    const p = clamp((vh - r.top) / (vh + r.height));
    const inner = s.firstElementChild as HTMLElement | null;
    if (inner) inner.style.transform = `translate3d(${(30 - p * 80).toFixed(2)}%, 0, 0)`;
  }
}

/** The timeline fills as you read, and each section's dot lights as it arrives. */
function timelines(vh: number) {
  for (const rail of rails) {
    const r = rail.getBoundingClientRect();
    const fill = rail.querySelector<HTMLElement>('[data-rail-fill]');
    if (fill) fill.style.transform = `scaleY(${clamp((vh * 0.55 - r.top) / Math.max(1, r.height)).toFixed(4)})`;
  }
  for (const s of stories) s.classList.toggle('is-lit', s.getBoundingClientRect().top < vh * 0.55);
}

/** A flip section takes on its own colours while it fills the middle of the screen. */
function themeFlips(vh: number) {
  for (const f of flips) {
    const r = f.getBoundingClientRect();
    f.classList.toggle('is-flipped', r.top < vh * 0.55 && r.bottom > vh * 0.45);
  }
}

/** Each chapter's index lights the last of its sections you've reached. */
function chapterIndexes(vh: number) {
  for (const links of indexes) {
    let last: HTMLAnchorElement | null = null;
    for (const a of links) {
      const el = document.getElementById(a.dataset.subnav ?? '');
      if (el && el.getBoundingClientRect().top < vh * 0.45) last = a;
    }
    for (const a of links) a.classList.toggle('is-on', a === last);
  }
}

onScrollFrame(() => {
  const vh = window.innerHeight;
  if (!reduce) {
    heroDepth();
    nightDepth();
    leaves();
    chapterTitles(vh);
    slideWords(vh);
  }
  heroAway();
  timelines(vh);
  themeFlips(vh);
  chapterIndexes(vh);
});

// The hero's entrance: one authored moment once the type is ready.
if (hero) {
  const ready = () => hero.classList.add('is-ready');
  if (reduce) ready();
  else (document.fonts?.ready ?? Promise.resolve()).then(() => requestAnimationFrame(ready));
}

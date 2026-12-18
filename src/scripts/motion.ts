// The page's scroll motion, after the reference video, in one requestAnimationFrame loop.
// (The opening page has its own: scripts/hero.ts.)
// Each step below has one job; only transforms and opacity move. Under Reduce Motion the
// lights and the index still work, and nothing travels.

import { clamp, onScrollFrame, prefersReducedMotion } from './frame';

const reduce = prefersReducedMotion();

const hero = document.querySelector<HTMLElement>('[data-hero]');
const titles = Array.from(document.querySelectorAll<HTMLElement>('[data-chapter-title]'));
const rails = Array.from(document.querySelectorAll<HTMLElement>('[data-rail]'));
const stories = Array.from(document.querySelectorAll<HTMLElement>('[data-story]'));
const pans = Array.from(document.querySelectorAll<HTMLElement>('[data-pan]'));

// Each chapter index with its links, so one section is lit per index.
const indexes = Array.from(document.querySelectorAll<HTMLOListElement>('ol'))
  .map((ol) => Array.from(ol.querySelectorAll<HTMLAnchorElement>('[data-subnav]')))
  .filter((links) => links.length > 0);

/** Chapter titles grow into place as their chapter arrives, never past their column. On a phone,
 * where the title sits right above its words, it only grows: rising, it would cross them. */
function chapterTitles(vh: number) {
  const rise = window.innerWidth >= 980 ? 56 : 0;
  for (const t of titles) {
    const p = clamp((vh * 0.92 - t.getBoundingClientRect().top) / (vh * 0.55));
    t.style.transform = `translate3d(0, ${((1 - p) * rise).toFixed(1)}px, 0) scale(${(0.9 + 0.1 * p).toFixed(4)})`;
    t.style.opacity = (0.2 + 0.8 * p).toFixed(3);
  }
}

/** A photo drifts a little in its frame while its chapter passes, as if behind glass. It follows
 * the chapter, not the photo: beside the words, the photo itself stays put while you read. */
function photoPans(vh: number) {
  for (const pan of pans) {
    const host = pan.closest<HTMLElement>('.chapter__grid, section') ?? pan;
    const r = host.getBoundingClientRect();
    const p = clamp((vh - r.top) / (vh + r.height));
    pan.style.transform = `translate3d(0, ${((0.5 - p) * 8).toFixed(2)}%, 0)`;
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
    chapterTitles(vh);
    photoPans(vh);
  }
  timelines(vh);
  chapterIndexes(vh);
});

// The hero's entrance: one authored moment once the type is ready.
if (hero) {
  const ready = () => hero.classList.add('is-ready');
  if (reduce) ready();
  else (document.fonts?.ready ?? Promise.resolve()).then(() => requestAnimationFrame(ready));
}

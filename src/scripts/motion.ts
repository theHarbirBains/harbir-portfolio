// The page's scroll motion, after the reference video, in one requestAnimationFrame loop:
// - the hero's depth: the name behind Harbir drifts up faster than he does;
// - chapter titles slide up and settle as their chapter arrives;
// - a giant word slides across the screen as it passes;
// - the experience timeline fills, and each job's dot lights as you reach it;
// - a chapter's index lights the section you're reading;
// - a flip section takes on its own colours while it's on screen.
// Only transforms and opacity move. Reduce Motion keeps the lights and flips, and nothing moves.

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const hero = document.querySelector<HTMLElement>('[data-hero]');
const heroName = hero?.querySelector<HTMLElement>('[data-depth="name"]');
const heroMe = hero?.querySelector<HTMLElement>('[data-depth="me"]');
const titles = Array.from(document.querySelectorAll<HTMLElement>('[data-chapter-title]'));
const slides = Array.from(document.querySelectorAll<HTMLElement>('[data-slide]'));
const rails = Array.from(document.querySelectorAll<HTMLElement>('[data-rail]'));
const stories = Array.from(document.querySelectorAll<HTMLElement>('[data-story]'));
const flips = Array.from(document.querySelectorAll<HTMLElement>('[data-flip]'));
const subnav = Array.from(document.querySelectorAll<HTMLAnchorElement>('[data-subnav]'));

let queued = false;

function frame() {
  queued = false;
  const vh = window.innerHeight;

  if (!reduce && hero && heroName && heroMe) {
    const r = hero.getBoundingClientRect();
    const p = clamp(-r.top / Math.max(1, r.height));
    heroName.style.transform = `translate3d(0, ${(-p * 160).toFixed(1)}px, 0) scale(${(1 - p * 0.08).toFixed(4)})`;
    heroName.style.opacity = (1 - p * 0.75).toFixed(3);
    heroMe.style.transform = `translate3d(0, ${(p * 60).toFixed(1)}px, 0) scale(${(1 + p * 0.05).toFixed(4)})`;
  }

  if (!reduce) {
    for (const t of titles) {
      const top = t.getBoundingClientRect().top;
      const p = clamp((vh * 0.92 - top) / (vh * 0.55));
      t.style.transform = `translate3d(0, ${((1 - p) * 56).toFixed(1)}px, 0) scale(${(0.9 + 0.1 * p).toFixed(4)})`;
      t.style.opacity = (0.2 + 0.8 * p).toFixed(3);
    }
    for (const s of slides) {
      const r = s.getBoundingClientRect();
      const p = clamp((vh - r.top) / (vh + r.height));
      const inner = s.firstElementChild as HTMLElement | null;
      if (inner) inner.style.transform = `translate3d(${(30 - p * 80).toFixed(2)}%, 0, 0)`;
    }
  }

  for (const rail of rails) {
    const r = rail.getBoundingClientRect();
    const p = clamp((vh * 0.55 - r.top) / Math.max(1, r.height));
    const fill = rail.querySelector<HTMLElement>('[data-rail-fill]');
    if (fill) fill.style.transform = `scaleY(${p.toFixed(4)})`;
  }

  for (const s of stories) {
    s.classList.toggle('is-lit', s.getBoundingClientRect().top < vh * 0.55);
  }

  for (const f of flips) {
    const r = f.getBoundingClientRect();
    f.classList.toggle('is-flipped', r.top < vh * 0.55 && r.bottom > vh * 0.45);
  }

  if (subnav.length) {
    // One per chapter: light the last section passed within each index.
    const groups = new Map<Element, HTMLAnchorElement[]>();
    for (const a of subnav) {
      const list = a.closest('ol');
      if (list) groups.set(list, [...(groups.get(list) ?? []), a]);
    }
    for (const links of groups.values()) {
      let last: HTMLAnchorElement | null = null;
      for (const a of links) {
        const el = document.getElementById(a.dataset.subnav ?? '');
        if (el && el.getBoundingClientRect().top < vh * 0.45) last = a;
      }
      for (const a of links) a.classList.toggle('is-on', a === last);
    }
  }
}

const queue = () => {
  if (!queued) {
    queued = true;
    requestAnimationFrame(frame);
  }
};

window.addEventListener('scroll', queue, { passive: true });
window.addEventListener('resize', queue, { passive: true });
document.fonts?.ready.then(queue);
frame();

// The hero's entrance: one authored moment once the type is ready.
if (hero) {
  const ready = () => hero.classList.add('is-ready');
  if (reduce) ready();
  else (document.fonts?.ready ?? Promise.resolve()).then(() => requestAnimationFrame(ready));
}

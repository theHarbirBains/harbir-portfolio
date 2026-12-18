// All the projects at once, and the ring (ProjectCarousel.astro). The grid of every project is
// shown first. "View as carousel", under it, turns it into the ring: each tile flies onto its
// card's place round the ring (the ones round the back aren't seen), the bar and its switch coming
// in once they've landed. "Back to all projects" (or Escape) flies the cards back into their tiles,
// the ones round the back rising in from the middle. A tile opens its project's sheet, growing
// out of the tile and back into it. Focus goes to the ring (so the arrow keys turn it), and back
// to the tile of the project that was in front. The page holds its place: if the top would be
// under the bar, it comes into view. Under Reduce Motion it changes at once.

import { prefersReducedMotion } from './frame';
import type { Ring } from './ring';

const GROW = 'cubic-bezier(0.16, 1, 0.3, 1)';
const FLY = 620;

type Box = { x: number; y: number; w: number; h: number };
const box = (r: DOMRect): Box => ({ x: r.left + r.width / 2, y: r.top + r.height / 2, w: r.width, h: r.height });
// What puts something the size and place of `to` (scaled about its middle) where `from` is.
const onto = (to: Box, from: Box) => `translate(${from.x - to.x}px, ${from.y - to.y}px) scale(${from.w / to.w})`;

export function runProjectGrid(root: HTMLElement, ring: Ring) {
  const carousel = root.querySelector<HTMLElement>('[data-ring-carousel]');
  const toRingButton = root.querySelector<HTMLButtonElement>('[data-to-ring]');
  const toGridButton = root.querySelector<HTMLButtonElement>('[data-to-grid]');
  const bar = root.querySelector<HTMLElement>('.ring__bar');
  const tiles = Array.from(root.querySelectorAll<HTMLElement>('[data-ptile]'));
  if (!carousel || !toRingButton || !toGridButton || tiles.length !== ring.cards.length) return;
  const reduce = prefersReducedMotion();
  const n = tiles.length;
  let busy = false;

  // Keeps the top of whichever is shown in view below the bar.
  const intoView = () => {
    const top = root.getBoundingClientRect().top;
    if (top < 90) window.scrollBy({ top: top - 100, behavior: reduce ? 'auto' : 'smooth' });
  };
  const settle = (animations: Animation[]) => {
    busy = true;
    Promise.allSettled(animations.map((a) => a.finished)).then(() => (busy = false));
  };
  // The controls of the one just shown come in once the cards have landed.
  const comeIn = (els: (HTMLElement | null)[]) =>
    els.forEach((el) =>
      el?.animate([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], {
        duration: 420,
        delay: 260,
        easing: GROW,
        fill: 'backwards',
      }),
    );

  // ---------- The grid onto the ring ----------
  const toRing = () => {
    if (busy || root.classList.contains('is-ring')) return;
    const from = tiles.map((t) => box(t.getBoundingClientRect()));
    root.classList.add('is-ring');
    ring.refresh();
    ring.stage.focus({ preventScroll: true });
    if (!reduce) {
      const stage = ring.stage.getBoundingClientRect();
      const flights: Animation[] = [];
      ring.cards.forEach((c, i) => {
        const seen = Number(c.style.opacity || 1);
        if (seen < 0.05) return;
        // Where the card sits before its place on the ring (its own box, in the middle of the stage).
        const home = { x: stage.left + c.offsetLeft + c.offsetWidth / 2, y: stage.top + c.offsetTop + c.offsetHeight / 2, w: c.offsetWidth, h: c.offsetHeight };
        flights.push(
          c.animate([{ transform: onto(home, from[i]), opacity: 0.4 }, { transform: c.style.transform, opacity: seen }], {
            duration: FLY,
            delay: i * 25,
            easing: GROW,
            fill: 'backwards',
          }),
        );
      });
      comeIn([bar, toGridButton]);
      settle(flights);
    }
    intoView();
  };

  // ---------- The ring back into the grid ----------
  const toGrid = () => {
    if (busy || !root.classList.contains('is-ring')) return;
    const from = ring.cards.map((c) => ({ at: box(c.getBoundingClientRect()), seen: Number(c.style.opacity || 1) }));
    const front = Math.max(0, ring.cards.findIndex((c) => c.classList.contains('is-front')));
    const middle = box(ring.stage.getBoundingClientRect());
    root.classList.remove('is-ring');
    ring.say(`All ${n} projects`);
    tiles[front].querySelector<HTMLElement>('[data-pshow]')?.focus({ preventScroll: true });
    if (!reduce) {
      const flights: Animation[] = [];
      tiles.forEach((t, i) => {
        const to = box(t.getBoundingClientRect());
        const f = from[i];
        // A card round the back rises in from the middle of the ring.
        const start = f.seen > 0.05 ? onto(to, f.at) : `translate(${middle.x - to.x}px, ${middle.y - to.y}px) scale(0.6)`;
        flights.push(
          t.animate([{ transform: start, opacity: Math.max(0.35, f.seen > 0.05 ? f.seen : 0) }, { transform: 'none', opacity: 1 }], {
            duration: FLY,
            delay: i * 35,
            easing: GROW,
            fill: 'backwards',
          }),
        );
      });
      comeIn([toRingButton]);
      settle(flights);
    }
    intoView();
  };

  toRingButton.addEventListener('click', toRing);
  toGridButton.addEventListener('click', toGrid);
  // Escape leaves the ring for the grid (unless a sheet is open: Escape closes that first).
  carousel.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !document.documentElement.classList.contains('has-sheet')) {
      e.preventDefault();
      toGrid();
    }
  });
  // A tile opens its project's sheet, growing out of the tile.
  tiles.forEach((t, i) =>
    t.querySelector('[data-pshow]')?.addEventListener('click', () => ring.open(i, t)),
  );
}

// The toolkit in About (Toolkit.astro). One choice at a time, from a tile round the hub or the bar
// under it (All, or a group): both show it pressed, the bar's highlight slides to it (pill.ts), the
// panel shows its heading and brings its tools in, a few at a time. Choosing a group turns the
// block a quarter turn (the way the choice moved round the ring), its new glyph coming up on top
// as the old one goes, and glides the light on the ring round to the group's tile, the shorter
// way; All lights the whole ring. The block floats only while it's on screen. Under Reduce Motion
// everything changes at once.

import { prefersReducedMotion } from './frame';
import { slidePill } from './pill';

const SPRING = 'cubic-bezier(0.34, 1.4, 0.64, 1)';
const OUT = 'cubic-bezier(0.16, 1, 0.3, 1)';
const TILT = 'rotateX(57deg)';

export function runToolkit(root: HTMLElement) {
  const picks = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-tk-pick]'));
  const views = Array.from(root.querySelectorAll<HTMLElement>('[data-tk-view]'));
  const glyphs = Array.from(root.querySelectorAll<HTMLElement>('[data-tk-glyph]'));
  const iso = root.querySelector<HTMLElement>('[data-tk-iso]');
  const turn = root.querySelector<HTMLElement>('[data-tk-turn]');
  const comet = root.querySelector<HTMLElement>('[data-tk-comet]');
  const bar = root.querySelector<HTMLElement>('[data-tk-bar]');
  const hl = root.querySelector<HTMLElement>('[data-tk-hl]');
  const status = root.querySelector<HTMLElement>('[data-tk-status]');
  if (!iso || !turn || !comet || !bar || !hl) return;
  const reduce = prefersReducedMotion();

  // The groups in their order round the ring (the tiles, from the top, clockwise).
  const ring = Array.from(root.querySelectorAll<HTMLElement>('.node[data-tk-pick]')).map((n) => n.dataset.tkPick ?? '');
  const step = 360 / ring.length;
  const viewOf = (id: string) => views.find((v) => v.dataset.tkView === id);

  let current = '';
  let spin = 45; // the block's turn (its corner to the front)
  let cometAt = 0; // the light's place round the ring, in degrees from the top

  const placeHighlight = (instant: boolean) => {
    const on = picks.find((p) => p.closest('[data-tk-bar]') && p.dataset.tkPick === current);
    if (!on) return;
    slidePill(hl, on.offsetLeft, on.offsetWidth, instant);
    bar.classList.add('has-on');
  };
  // On a narrow screen the bar scrolls: keep the chosen one in it.
  const barToChoice = (instant: boolean) => {
    const on = picks.find((p) => p.closest('[data-tk-bar]') && p.dataset.tkPick === current);
    if (!on || bar.scrollWidth <= bar.clientWidth) return;
    bar.scrollTo({ left: on.offsetLeft - (bar.clientWidth - on.offsetWidth) / 2, behavior: instant || reduce ? 'auto' : 'smooth' });
  };

  const choose = (id: string, instant = false) => {
    if (id === current) return;
    const was = current;
    current = id;
    const all = id === 'all';
    root.classList.toggle('is-all', all);
    picks.forEach((p) => p.setAttribute('aria-pressed', String(p.dataset.tkPick === id)));
    placeHighlight(instant || reduce);
    barToChoice(instant);

    // The panel: the chosen view, its heading, then its tools a few at a time.
    views.forEach((v) => v.classList.toggle('is-on', v.dataset.tkView === id));
    const view = viewOf(id);
    if (view && !instant && !reduce) {
      Array.from(view.querySelectorAll<HTMLElement>('.tk__name, .tk__line')).forEach((h) =>
        h.animate([{ opacity: 0, transform: 'translateY(6px)' }, { opacity: 1, transform: 'none' }], { duration: 360, easing: OUT }),
      );
      Array.from(view.querySelectorAll<HTMLElement>('.tool')).forEach((t, i) =>
        t.animate([{ opacity: 0, transform: 'translateY(10px) scale(0.96)' }, { opacity: 1, transform: 'none' }], {
          duration: 420,
          delay: 60 + Math.min(i, 12) * 28,
          easing: OUT,
          fill: 'backwards',
        }),
      );
    }

    // The block: a quarter turn the way the choice moved, the new glyph on top.
    const from = ring.indexOf(was);
    const to = ring.indexOf(id);
    const dir = from === -1 || to === -1 ? 1 : Math.sign(((to - from + ring.length * 1.5) % ring.length) - ring.length / 2) || 1;
    const spinFrom = spin;
    if (was) spin += 90 * dir;
    glyphs.forEach((g) => g.classList.toggle('is-on', g.dataset.tkGlyph === id));
    iso.style.transform = `${TILT} rotateZ(${spin}deg)`;
    turn.style.transform = `rotateZ(${-spin}deg)`;
    if (!instant && !reduce && was) {
      const timing = { duration: 760, easing: SPRING };
      iso.animate([{ transform: `${TILT} rotateZ(${spinFrom}deg)` }, { transform: `${TILT} rotateZ(${spin}deg)` }], timing);
      turn.animate([{ transform: `rotateZ(${-spinFrom}deg)` }, { transform: `rotateZ(${-spin}deg)` }], timing);
      glyphs.forEach((g) => {
        if (g.dataset.tkGlyph === id) g.animate([{ opacity: 0, transform: 'scale(0.6)' }, { opacity: 1, transform: 'none' }], { duration: 420, delay: 180, easing: OUT, fill: 'backwards' });
        else if (g.dataset.tkGlyph === was) g.animate([{ opacity: 1 }, { opacity: 0, transform: 'scale(0.7)' }], { duration: 220, easing: 'ease-in' });
      });
    }

    // The light on the ring: round to the tile, the shorter way (All: the whole ring lights).
    if (!all && to !== -1) {
      const target = to * step;
      let delta = (((target - cometAt) % 360) + 540) % 360 - 180;
      if (instant || reduce) delta = target - cometAt;
      const cometFrom = cometAt;
      cometAt += delta;
      comet.style.transform = `rotate(${cometAt}deg)`;
      if (!instant && !reduce && Math.abs(delta) > 0.5) {
        comet.animate([{ transform: `rotate(${cometFrom}deg)` }, { transform: `rotate(${cometAt}deg)` }], { duration: 820, easing: OUT });
      }
    }
  };

  picks.forEach((p) =>
    p.addEventListener('click', () => {
      const id = p.dataset.tkPick ?? '';
      if (id === current) return;
      choose(id);
      const view = viewOf(id);
      if (status && view) {
        const n = view.querySelectorAll('.tool').length;
        status.textContent = `${view.querySelector('h4')?.textContent?.trim()}: ${n} ${n === 1 ? 'tool' : 'tools'}`;
      }
    }),
  );

  // The first group to start, at once.
  choose(root.dataset.first ?? ring[0], true);

  // The bar's highlight follows the buttons' sizes (fonts, a resize).
  new ResizeObserver(() => placeHighlight(true)).observe(bar);
  document.fonts?.ready.then(() => placeHighlight(true));

  // The block floats only while it's on screen.
  new IntersectionObserver(([e]) => root.classList.toggle('is-off', !e.isIntersecting)).observe(root);
}

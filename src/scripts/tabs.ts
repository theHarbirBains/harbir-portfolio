// The tabs in a sheet (SheetTabs.astro): choosing one, the highlight sliding to it, its parts coming in.
import { slidePill } from './pill';

// Each sheet's tabs: a click, or the arrow keys, Home and End on the bar, shows that tab, the
// highlight sliding to it (at once under Reduce Motion), the tab's words easing in and the sheet
// scrolling it to the top. The
// highlight is placed as soon as the bar has a size (the sheet's hidden until it opens), and the
// sheet opens on its first tab every time.

const EASE = 'cubic-bezier(0.16, 1, 0.3, 1)';
const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

document.querySelectorAll<HTMLElement>('[data-ptabs]').forEach((root) => {
  const bar = root.querySelector<HTMLElement>('[role="tablist"]');
  const hl = root.querySelector<HTMLElement>('.ptabs__hl');
  const tabs = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-ptab]'));
  const panels = Array.from(root.querySelectorAll<HTMLElement>('[data-ppanel]'));
  if (!bar || !hl || !tabs.length) return;
  let current = 0;

  const place = (instant: boolean) => slidePill(hl, tabs[current].offsetLeft, tabs[current].offsetWidth, instant || reduce());

  const select = (i: number, { instant = false } = {}) => {
    const changed = i !== current;
    current = i;
    tabs.forEach((t, k) => {
      t.setAttribute('aria-selected', String(k === i));
      t.tabIndex = k === i ? 0 : -1;
      t.classList.toggle('is-on', k === i);
    });
    panels.forEach((p, k) => (p.hidden = k !== i));
    place(instant);
    if (changed && !instant && !reduce()) {
      panels[i].animate([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], {
        duration: 360,
        easing: EASE,
      });
    }
  };

  // Choosing a tab brings its section up to the top of the sheet: the bar there, its words right
  // under it. On a phone, where the bar is as wide as the sheet, it stops under the close button.
  // A short tab is given the room to get there.
  const sheet = root.closest('dialog');
  const scroller = root.closest<HTMLElement>('[data-sheet-panel]');
  const closeButton = sheet?.querySelector<HTMLElement>('[data-close]');
  const bringUp = () => {
    // (Where all of it's in view already, there's nothing to bring up.)
    if (!scroller || scroller.scrollHeight <= scroller.clientHeight + 1) return;
    const view = scroller.getBoundingClientRect();
    const at = bar.getBoundingClientRect();
    const x = closeButton?.getBoundingClientRect();
    const gap = x && at.right > x.left - 8 ? x.bottom - view.top + 10 : 18;
    const below = parseFloat(getComputedStyle(root.parentElement ?? root).paddingBottom) || 0;
    root.style.minHeight = `${scroller.clientHeight - gap - below}px`;
    scroller.scrollTo({ top: scroller.scrollTop + at.top - view.top - gap, behavior: reduce() ? 'auto' : 'smooth' });
  };

  panels.forEach((p, k) => (p.hidden = k !== 0));
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => {
      select(i);
      bringUp();
    });
    t.addEventListener('keydown', (e) => {
      const last = tabs.length - 1;
      const to =
        e.key === 'ArrowRight' ? (i === last ? 0 : i + 1)
        : e.key === 'ArrowLeft' ? (i === 0 ? last : i - 1)
        : e.key === 'Home' ? 0
        : e.key === 'End' ? last
        : -1;
      if (to === -1) return;
      e.preventDefault();
      select(to);
      tabs[to].focus({ preventScroll: true });
      bringUp();
    });
  });
  new ResizeObserver(() => bar.offsetWidth && place(true)).observe(bar);
  sheet?.addEventListener('close', () => {
    select(0, { instant: true });
    root.style.minHeight = '';
  });
});

// A list marked data-stagger (a project's features, what he learned) eases in one after another each
// time it comes into view; at once under Reduce Motion.
document.querySelectorAll<HTMLElement>('[data-stagger]').forEach((list) => {
  let shown = false;
  new IntersectionObserver(
    ([e]) => {
      const was = shown;
      shown = e.isIntersecting;
      if (!shown || was || reduce()) return;
      Array.from(list.children).forEach((item, k) =>
        (item as HTMLElement).animate([{ opacity: 0, transform: 'translateY(16px)' }, { opacity: 1, transform: 'none' }], {
          duration: 520,
          delay: k * 70,
          easing: EASE,
          fill: 'backwards',
        }),
      );
    },
    { threshold: 0.1 },
  ).observe(list);
});

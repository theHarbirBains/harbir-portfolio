// The menu (PillNav.astro): which section the page is on, the highlight and his cartoon following it.
import { onScrollFrame } from './frame';
import { slidePill } from './pill';

const nav = document.querySelector<HTMLElement>('[data-pnav]');
const hl = nav?.querySelector<HTMLElement>('.pnav__hl');
const ghost = nav?.querySelector<HTMLElement>('.pnav__ghost');
const hero = document.querySelector<HTMLElement>('[data-hero]');
const mark = nav?.querySelector<HTMLElement>('.pnav__mark');
const links = nav ? Array.from(nav.querySelectorAll<HTMLAnchorElement>('.pnav__a')) : [];
let current: HTMLAnchorElement | null = null;
let markX = 0;

const moveTo = (a: HTMLAnchorElement | null) => {
  if (!nav || !hl || !mark) return;
  for (const l of links) {
    l.classList.toggle('is-on', l === a);
    if (l === a) l.setAttribute('aria-current', 'true');
    else l.removeAttribute('aria-current');
  }
  current = a;
  const shown = !!a && a.offsetParent !== null;
  const wasShown = nav.classList.contains('has-on');
  nav.classList.toggle('has-on', shown);
  if (!a || !shown) return;
  slidePill(hl, a.offsetLeft, a.offsetWidth, !wasShown);
  if (ghost && a === hovered) nav.classList.remove('is-hovering');

  // He stands over the middle of the section's name.
  const x = a.offsetLeft + a.offsetWidth / 2 - mark.offsetWidth / 2;
  if (!wasShown) {
    // Appearing, he's simply there: no slide in from the side.
    mark.style.transition = 'none';
    mark.style.transform = `translateX(${x}px)`;
    void mark.offsetWidth;
    mark.style.transition = '';
  } else if (Math.abs(x - markX) > 1) {
    mark.classList.remove('is-going-r', 'is-going-l');
    void mark.offsetWidth;
    mark.classList.add(x > markX ? 'is-going-r' : 'is-going-l');
    mark.style.transform = `translateX(${x}px)`;
  }
  markX = x;
};

// You're in the last section whose top has passed 45% of the screen. A page without these
// sections (the case study) lights none.
const pairs = links
  .map((l) => ({ l, s: document.getElementById(l.dataset.for ?? '') }))
  .filter((p): p is { l: HTMLAnchorElement; s: HTMLElement } => !!p.s);

// Hovering another section shows a faint pill there first, sliding as the cursor moves along.
let hovered: HTMLAnchorElement | null = null;
if (nav && ghost && matchMedia('(hover: hover)').matches) {
  for (const l of links)
    l.addEventListener('pointerenter', () => {
      const fresh = !nav.classList.contains('is-hovering');
      hovered = l;
      if (l === current) return nav.classList.remove('is-hovering');
      slidePill(ghost, l.offsetLeft, l.offsetWidth, fresh);
      nav.classList.add('is-hovering');
    });
  nav.addEventListener('pointerleave', () => {
    hovered = null;
    nav.classList.remove('is-hovering');
  });
}

// A tap answers at once: the highlight moves to what you chose and holds there while the page
// glides to it, instead of flickering through the sections on the way.
let holdUntil = 0;
for (const l of links)
  l.addEventListener('click', () => {
    holdUntil = performance.now() + 1100;
    moveTo(l);
  });

// Where the page fades under the bar, when it's at the top: gone above its upper third, all
// there from two thirds down, so a pinned chapter title just under it stays whole (the styles
// in global.css).
const main = document.querySelector<HTMLElement>('main');
const root = document.documentElement;
const atTop = matchMedia('(min-width: 1100px)');
const measureEdge = () => {
  if (!nav || !main) return;
  main.style.setProperty('--edge-a', `${Math.round(nav.offsetTop + nav.offsetHeight * 0.3)}px`);
  main.style.setProperty('--edge-b', `${Math.round(nav.offsetTop + nav.offsetHeight * 0.7)}px`);
};

if (nav) {
  measureEdge();
  onScrollFrame(
    () => {
      // On a phone or tablet it waits out the opening page (its own buttons are there), then rises.
      const gone = hero ? (window.scrollY - hero.offsetTop) / Math.max(1, hero.offsetHeight) : 1;
      const until = hero ? hero.offsetTop + hero.offsetHeight * 0.45 : window.innerHeight * 0.4;
      nav.classList.toggle('is-tucked', window.scrollY < until);
      // Over the opening sunset, clear and warmed to it; its glass coming in as the sunset fades
      // (hero.ts's pace).
      if (hero) {
        const t = Math.min(1, Math.max(0, gone / 0.5));
        nav.style.setProperty('--sun', (Math.pow(1 - t, 3)).toFixed(3));
      }
      if (main) {
        main.style.setProperty('--sy', `${Math.round(window.scrollY - main.offsetTop)}px`);
        // On the home page, only once the opening sunset has faded (hero.ts), so it stays whole.
        root.classList.toggle('has-edge', atTop.matches && window.scrollY > 0 && gone > 0.75);
      }
      const line = window.innerHeight * 0.45;
      let on: HTMLAnchorElement | null = null;
      for (const p of pairs) if (p.s.getBoundingClientRect().top <= line) on = p.l;
      if (on !== current && performance.now() > holdUntil) moveTo(on);
    },
    {
      onResize: () => {
        current = null;
        measureEdge();
      },
    },
  );
}

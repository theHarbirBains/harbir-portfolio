// An opened Beyond Code sheet's picture tucking itself away (HustleSheet.astro, GuitarScene.astro).
// A moment after the sheet opens, the picture draws aside by itself and the words glide over into
// the room it leaves, nothing to press (his ask, 2026-12-23); choosing a tab or scrolling the words
// does it sooner. Scrolled (or swiped) back up at the top, it comes back. Each time the sheet opens
// it's there again.
//   [data-tuck]      what gives its room up: its width beside the words, its height above them on
//                    a narrow screen. "curtain": a photo flush with the sheet's edge, closing into
//                    it; "print": a framed print, slid away off the sheet.
//   [data-tuck-pic]  what's seen of it, kept at its size while it goes, then hidden (the styles).
import { prefersReducedMotion } from './frame';

const HOLD_MS = 1500; // from the sheet opening: it grows (0.56s), then he's there a moment
const GO_MS = 1000; // the picture going, or coming back: it leads
const OUT_AT = 200; // the words stepping out of its way once it's moving
const OUT_MS = 150;
const GLIDE_MS = 800; // then each part of them gliding into the room it leaves
const STAGGER_MS = 60;
const IN_OUT = 'cubic-bezier(0.76, 0, 0.24, 1)';
const GLIDE = 'cubic-bezier(0.22, 1, 0.36, 1)';

// Beside the words from here up (the styles); above them below it.
const beside = matchMedia('(min-width: 860px)');

// The print slid off the sheet, turning a little as it goes.
const slid = (across: boolean): Keyframe[] => [
  { transform: 'none', opacity: 1 },
  { opacity: 1, offset: 0.55 },
  { transform: across ? 'translateX(-118%) rotate(-8deg) scale(0.94)' : 'translateY(-70%) rotate(-5deg) scale(0.9)', opacity: 0 },
];
// The photo closing into the sheet's edge, drifting the same way inside as it goes.
const curtain = (across: boolean) => ({
  closes: { clipPath: ['inset(0 0 0 0)', across ? 'inset(0 100% 0 0)' : 'inset(0 0 100% 0)'] },
  drifts: [
    { transform: 'none', opacity: 1 },
    { transform: across ? 'translateX(-12%) scale(1.05)' : 'translateY(-12%) scale(1.05)', opacity: 0.5 },
  ],
});

document.querySelectorAll<HTMLElement>('[data-tuck]').forEach((room) => {
  const sheet = room.closest('dialog');
  const pic = room.querySelector<HTMLElement>('[data-tuck-pic]') ?? room;
  const panel = sheet?.querySelector<HTMLElement>('[data-sheet-panel]');
  const words = sheet?.querySelector<HTMLElement>('[data-sheet-content]');
  const tabs = sheet?.querySelector<HTMLElement>('[data-ptabs]');
  if (!sheet || !panel || !words) return;
  const print = room.dataset.tuck === 'print';
  let tucked = false;
  let busy = false;
  let run = 0; // which tuck is going, so one cut short (the sheet closing) stops there
  let timer = 0;
  let last = 0;
  let glides: Animation[] = [];
  // Open, and not shrinking away (scripts/sheet.ts).
  const shown = () => sheet.open && !sheet.classList.contains('is-closing');

  // The words' parts, each gliding on its own: a tab bar and the part it shows, not the whole.
  const parts = () =>
    Array.from(words.children)
      .flatMap((el) => (el.matches('[data-ptabs]') ? Array.from(el.children) : [el]))
      .filter((el): el is HTMLElement => el instanceof HTMLElement && el.getClientRects().length > 0);
  const settle = () => {
    for (const el of [pic, words, ...Array.from(pic.children)]) el.getAnimations().forEach((a) => a.cancel());
    glides.forEach((a) => a.cancel());
    glides = [];
    pic.style.removeProperty('width');
    pic.style.removeProperty('height');
    pic.style.removeProperty('visibility');
  };

  const tuck = async (on: boolean) => {
    if (on === tucked || busy || !shown()) return;
    clearTimeout(timer);
    const me = ++run;
    const across = beside.matches;

    if (prefersReducedMotion()) {
      tucked = on;
      sheet.classList.toggle('is-tucked', on);
      words.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 240 });
      last = panel.scrollTop;
      return;
    }

    busy = true;
    const from = words.getBoundingClientRect();
    // The picture leads, kept at its size and in sight while it goes (or comes back).
    const size = pic.getBoundingClientRect();
    pic.style.width = `${size.width}px`;
    pic.style.height = `${size.height}px`;
    pic.style.visibility = 'visible';
    const timing: KeyframeAnimationOptions = { duration: GO_MS, easing: IN_OUT, fill: 'both', direction: on ? 'normal' : 'reverse' };
    const goes: Animation[] = [];
    if (print) goes.push(pic.animate(slid(across), timing));
    else {
      const { closes, drifts } = curtain(across);
      goes.push(pic.animate(closes, timing));
      for (const el of Array.from(pic.children)) goes.push(el.animate(drifts, timing));
    }

    // The words step out of its way, the room changes hands, and they glide in, one part after another.
    await words
      .animate([{ opacity: 1 }, { opacity: 0 }], { duration: OUT_MS, delay: OUT_AT, easing: 'ease-in', fill: 'forwards' })
      .finished.catch(() => {});
    if (me !== run || !shown()) return;
    tucked = on;
    sheet.classList.toggle('is-tucked', on);
    const to = words.getBoundingClientRect();
    // Only part of the way: from right where they were would be a long way to slide.
    const dx = Math.sign(from.left - to.left) * Math.min(Math.abs(from.left - to.left) * 0.45, 240);
    const dy = Math.sign(from.top - to.top) * Math.min(Math.abs(from.top - to.top) * 0.35, 160);
    glides = parts().map((el, i) =>
      el.animate(
        [{ transform: `translate(${dx}px, ${dy}px)`, opacity: 0 }, { opacity: 1, offset: 0.32 }, { transform: 'none', opacity: 1 }],
        { duration: GLIDE_MS, delay: i * STAGGER_MS, easing: GLIDE, fill: 'backwards' },
      ),
    );
    words.getAnimations().forEach((a) => a.cancel());
    last = panel.scrollTop;

    await Promise.all([...goes, ...glides].map((a) => a.finished.catch(() => {})));
    if (me !== run) return;
    settle();
    busy = false;
  };

  const reset = () => {
    run++;
    clearTimeout(timer);
    settle();
    busy = false;
    tucked = false;
    last = 0;
    sheet.classList.remove('is-tucked');
  };

  // By itself, a moment after the sheet opens; above the words, only if they're still at the top.
  new MutationObserver(() => {
    if (!sheet.open) return;
    reset();
    timer = window.setTimeout(() => {
      if (beside.matches || panel.scrollTop < 8) tuck(true);
    }, HOLD_MS);
  }).observe(sheet, { attributes: true, attributeFilter: ['open'] });
  sheet.addEventListener('close', reset);
  beside.addEventListener('change', reset);

  // Sooner: a tab chosen, or the words scrolled (beside them; above them it's simply scrolled past).
  // Before the tab itself answers (SheetTabs.astro), so the words step aside before they change.
  const onTab = (e: Event) => beside.matches && !!(e.target as Element).closest('[data-ptab]');
  tabs?.addEventListener('click', (e) => onTab(e) && tuck(true), { capture: true });
  tabs?.addEventListener('keydown', (e) => onTab(e) && /^(Arrow(Left|Right)|Home|End)$/.test(e.key) && tuck(true), { capture: true });
  panel.addEventListener(
    'scroll',
    () => {
      const y = panel.scrollTop;
      const up = y < last;
      last = y;
      if (busy) return;
      if (!tucked && beside.matches && y > 48) tuck(true);
      else if (tucked && up && y < 4) tuck(false);
    },
    { passive: true },
  );

  // A wheel or trackpad, where the sheet has nothing to scroll: pushed up at the top, back; pushed
  // down beside the words, away. A little of it, not a nudge. Or a swipe down, or a key that goes up.
  let pull = 0;
  let pullAt = 0;
  panel.addEventListener(
    'wheel',
    (e) => {
      if (busy || !e.deltaY) return;
      pull = e.timeStamp - pullAt > 300 || Math.sign(pull) !== Math.sign(e.deltaY) ? e.deltaY : pull + e.deltaY;
      pullAt = e.timeStamp;
      if (tucked && pull < -60 && panel.scrollTop <= 0) tuck(false);
      else if (!tucked && pull > 60 && beside.matches) tuck(true);
    },
    { passive: true },
  );
  let touchY = 0;
  panel.addEventListener('touchstart', (e) => (touchY = e.touches[0].clientY), { passive: true });
  panel.addEventListener(
    'touchmove',
    (e) => {
      if (tucked && !busy && panel.scrollTop <= 0 && e.touches[0].clientY - touchY > 50) tuck(false);
    },
    { passive: true },
  );
  sheet.addEventListener('keydown', (e) => {
    if (tucked && panel.scrollTop <= 0 && /^(ArrowUp|PageUp|Home)$/.test(e.key) && !(e.target as Element).closest('[data-ptab]')) tuck(false);
  });
});

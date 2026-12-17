// The jobs carousel (JobCarousel.astro): one card in front, the ones either side behind it. They
// go round by themselves every 6s, the dot in front filling as the next comes; they rest while
// they're pointed at, tabbed through, have a sheet open or are off screen (and for good with the
// pause button; never under Reduce Motion), carrying on from where they were. The dots, the arrow
// keys or a swipe bring another to the front any time, going round (after the last comes the
// first), and start its 6s afresh; a swipe follows the finger, then settles on the card it was
// thrown towards. Choosing a card (a click or tap on it, or its open button) brings it to the front and
// opens its sheet over the whole screen, growing out of the card; closing it (its button, Escape,
// or a click outside it) shrinks it back into the card.

import { prefersReducedMotion } from './frame';

const GROW = 'cubic-bezier(0.16, 1, 0.3, 1)';
const SHRINK = 'cubic-bezier(0.65, 0, 0.35, 1)';
// How long each job stays in front before the next comes round by itself.
const DWELL = 6000;

export function runCarousel(root: HTMLElement) {
  const track = root.querySelector<HTMLElement>('[data-track]');
  const cards = Array.from(root.querySelectorAll<HTMLElement>('[data-job]'));
  const dots = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-go]'));
  const sheets = Array.from(root.querySelectorAll<HTMLDialogElement>('[data-sheet]'));
  const status = root.querySelector<HTMLElement>('[data-status]');
  const n = cards.length;
  if (!track || n === 0) return;
  const reduce = prefersReducedMotion();

  let active = 0;
  const names = cards.map((c) => c.dataset.layer ?? '');

  const show = (to: number, announce = true) => {
    active = ((to % n) + n) % n;
    // A new one in front, by hand or by itself: its time starts afresh.
    waited = 0;
    cards.forEach((c, i) => {
      // Where it sits from the front, going round: -1 just behind on the left, 1 on the right.
      let k = (i - active + n) % n;
      if (k > n / 2) k -= n;
      c.dataset.pos = k === 0 ? 'active' : k === -1 ? 'prev' : k === 1 ? 'next' : 'away';
      c.setAttribute('aria-hidden', k === 0 ? 'false' : 'true');
      // Only the card in front's open button can be reached with the keyboard.
      c.querySelector('[data-open]')?.setAttribute('tabindex', k === 0 ? '0' : '-1');
    });
    dots.forEach((d, i) => (i === active ? d.setAttribute('aria-current', 'true') : d.removeAttribute('aria-current')));
    if (announce && status) status.textContent = `${names[active]}, ${active + 1} of ${n}`;
  };

  // ---------- Going round by itself ----------
  let waited = 0;
  let paused = false;
  let pointing = false;
  let focused = false;
  let onScreen = false;
  let timer = 0;
  let last = 0;
  const play = root.querySelector<HTMLButtonElement>('[data-play]');
  const running = () =>
    !reduce && !paused && !pointing && !focused && onScreen && openIndex === -1 && !document.hidden && n > 1;
  const tick = (ms: number) => {
    timer = 0;
    if (!running()) {
      last = 0;
      root.style.setProperty('--progress', '1');
      return;
    }
    if (last) waited += ms - last;
    last = ms;
    if (waited >= DWELL) show(active + 1, false);
    root.style.setProperty('--progress', Math.min(1, waited / DWELL).toFixed(4));
    timer = requestAnimationFrame(tick);
  };
  const go = () => {
    if (!timer && running()) timer = requestAnimationFrame(tick);
  };
  // Pointing at a card or the dots with a mouse (not the empty row either side), or tabbing
  // through it, holds it.
  root.addEventListener('pointermove', (e) => {
    const was = pointing;
    pointing = e.pointerType === 'mouse' && !!(e.target as Element).closest('[data-job], .jobs__controls');
    if (was && !pointing) go();
  });
  root.addEventListener('pointerleave', () => {
    pointing = false;
    go();
  });
  // (Only tabbing: a click leaves focus on what was clicked, and that shouldn't hold it.)
  root.addEventListener('focusin', (e) => (focused = (e.target as Element).matches(':focus-visible')));
  root.addEventListener('focusout', (e) => {
    if (!root.contains(e.relatedTarget as Node)) {
      focused = false;
      go();
    }
  });
  play?.addEventListener('click', () => {
    paused = !paused;
    play.setAttribute('aria-pressed', String(paused));
    play.setAttribute('aria-label', 'Pause the jobs going round');
    go();
  });
  document.addEventListener('visibilitychange', go);

  // ---------- A job's sheet ----------
  let openIndex = -1;
  let closing = false;
  const root$ = document.documentElement;

  const open = (i: number) => {
    const sheet = sheets[i];
    const card = cards[i];
    if (!sheet || openIndex !== -1) return;
    // Where the card is now, before it comes to the front.
    const from = card.getBoundingClientRect();
    show(i);
    openIndex = i;
    root$.classList.add('has-sheet');
    sheet.showModal();
    sheet.querySelector<HTMLElement>('[data-sheet-panel]')?.scrollTo(0, 0);
    if (reduce) return;
    const frame = sheet.querySelector<HTMLElement>('[data-sheet-frame]');
    const content = sheet.querySelector<HTMLElement>('[data-sheet-content]');
    if (!frame) return;
    const to = frame.getBoundingClientRect();
    frame.animate(
      [
        {
          transform: `translate(${from.left - to.left}px, ${from.top - to.top}px) scale(${from.width / to.width}, ${from.height / to.height})`,
          opacity: 0.5,
        },
        { transform: 'none', opacity: 1 },
      ],
      { duration: 560, easing: GROW },
    );
    // Its words come in once it's nearly grown, so they never show squeezed.
    content?.animate([{ opacity: 0, transform: 'translateY(14px)' }, { opacity: 1, transform: 'none' }], {
      duration: 420,
      delay: 220,
      easing: GROW,
      fill: 'backwards',
    });
  };

  const close = () => {
    const sheet = sheets[openIndex];
    if (!sheet || closing) return;
    const card = cards[openIndex];
    const frame = sheet.querySelector<HTMLElement>('[data-sheet-frame]');
    const done = () => {
      sheet.close();
      sheet.classList.remove('is-closing');
      closing = false;
    };
    if (reduce || !frame) return done();
    closing = true;
    sheet.classList.add('is-closing');
    const from = frame.getBoundingClientRect();
    const to = card.getBoundingClientRect();
    sheet.querySelector<HTMLElement>('[data-sheet-content]')?.animate([{ opacity: 1 }, { opacity: 0 }], {
      duration: 160,
      fill: 'forwards',
    });
    const shrink = frame.animate(
      [
        { transform: 'none', opacity: 1 },
        {
          transform: `translate(${to.left - from.left}px, ${to.top - from.top}px) scale(${to.width / from.width}, ${to.height / from.height})`,
          opacity: 0,
        },
      ],
      { duration: 380, easing: SHRINK, fill: 'forwards' },
    );
    shrink.onfinish = () => {
      done();
      frame.getAnimations().forEach((a) => a.cancel());
      sheet.querySelector<HTMLElement>('[data-sheet-content]')?.getAnimations().forEach((a) => a.cancel());
    };
  };

  sheets.forEach((sheet) => {
    sheet.querySelector('[data-close]')?.addEventListener('click', close);
    // Escape closes it the same way.
    sheet.addEventListener('cancel', (e) => {
      e.preventDefault();
      close();
    });
    // A click outside the sheet itself (on the dimmed screen round it).
    sheet.addEventListener('click', (e) => {
      const frame = sheet.querySelector('[data-sheet-frame]');
      if (frame && !frame.contains(e.target as Node)) close();
    });
    sheet.addEventListener('close', () => {
      openIndex = -1;
      root$.classList.remove('has-sheet');
      go();
    });
  });
  root.querySelectorAll<HTMLButtonElement>('[data-open]').forEach((b) =>
    b.addEventListener('click', (e) => {
      e.stopPropagation();
      open(Number(b.dataset.open));
    }),
  );

  // ---------- Moving round ----------
  dots.forEach((d) => d.addEventListener('click', () => show(Number(d.dataset.go))));
  track.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') show(active - 1);
    else if (e.key === 'ArrowRight') show(active + 1);
    else return;
    e.preventDefault();
  });
  root.querySelector('.jobs__controls')?.addEventListener('keydown', (e) => {
    const k = (e as KeyboardEvent).key;
    if (k === 'ArrowLeft') show(active - 1);
    else if (k === 'ArrowRight') show(active + 1);
    else return;
    e.preventDefault();
  });

  // A swipe: the row follows the finger (1:1 once it's clearly sideways), then a throw or a long
  // enough drag brings the next one round. A tap on a card opens it.
  let startX = 0;
  let startY = 0;
  let lastX = 0;
  let lastT = 0;
  let speed = 0;
  let dragging = false;
  let decided = false;
  let pointer = -1;
  track.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    pointer = e.pointerId;
    startX = lastX = e.clientX;
    startY = e.clientY;
    lastT = performance.now();
    speed = 0;
    dragging = false;
    decided = false;
  });
  track.addEventListener('pointermove', (e) => {
    if (e.pointerId !== pointer) return;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    if (!decided) {
      if (Math.abs(dx) < 10 && Math.abs(dy) < 10) return;
      decided = true;
      dragging = Math.abs(dx) > Math.abs(dy);
      if (!dragging) return;
      track.setPointerCapture(e.pointerId);
      track.classList.add('is-dragging');
    }
    if (!dragging) return;
    const now = performance.now();
    speed = (e.clientX - lastX) / Math.max(1, now - lastT);
    lastX = e.clientX;
    lastT = now;
    track.style.transform = `translate3d(${dx}px, 0, 0)`;
  });
  track.addEventListener('pointerup', (e) => {
    if (e.pointerId !== pointer) return;
    pointer = -1;
    if (dragging) {
      const dx = e.clientX - startX;
      track.classList.remove('is-dragging');
      track.style.transform = '';
      // Thrown, or dragged a fair way: the next one round that way.
      if (Math.abs(speed) > 0.45 || Math.abs(dx) > track.clientWidth * 0.12) show(active + (dx < 0 ? 1 : -1));
      dragging = false;
      return;
    }
    if (decided) return;
    const target = e.target as HTMLElement;
    // Its open button opens it by itself.
    if (target.closest('[data-open]')) return;
    const card = target.closest<HTMLElement>('[data-job]');
    if (card) open(Number(card.dataset.job));
  });
  track.addEventListener('pointercancel', (e) => {
    if (e.pointerId !== pointer) return;
    pointer = -1;
    dragging = false;
    track.classList.remove('is-dragging');
    track.style.transform = '';
  });

  // Its pictures only move, and it only goes round, while it's on screen.
  new IntersectionObserver(
    ([e]) => {
      onScreen = e.isIntersecting;
      root.classList.toggle('is-live', onScreen);
      go();
    },
    { rootMargin: '0px' },
  ).observe(root);

  show(0, false);
}

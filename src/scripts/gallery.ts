// A project's gallery (ProjectGallery.astro): its featured pictures (ProjectShow.astro) going round, its
// tiles, and the viewer every one of them opens in.
import { EASE_OUT, prefersReducedMotion as reduce } from './frame';
import { wireViewer } from './viewer';

// Each gallery: its featured phones (swung round by a title, a phone behind, or by themselves
// every DWELL until the first real click), its tiles (easing in as they show), and the viewer
// every picture opens in, in the order they're shown.
const DWELL = 6000;

document.querySelectorAll<HTMLElement>('[data-gallery]').forEach((gal) => {
  const items = Array.from(gal.querySelectorAll<HTMLAnchorElement>('[data-gal-item]'));
  const viewerEl = gal.querySelector<HTMLElement>('[data-viewer]');
  if (!viewerEl || !items.length) return;
  const sheet = gal.closest('dialog');
  const viewer = wireViewer(viewerEl, items, {
    sheet,
    onShut: (back) => {
      // The one just looked at stays in front; back to what opened it (the phone in front, if it
      // was a featured one).
      if (back.dataset.showPhone !== undefined) choose(Number(back.dataset.showPhone));
      (back.hasAttribute('data-show-phone') ? gal.querySelector<HTMLElement>('[data-pos="front"]') : back)?.focus({
        preventScroll: true,
      });
    },
  });

  // ---------- The featured phones ----------
  const showEl = gal.querySelector<HTMLElement>('[data-show]');
  const deck = gal.querySelector<HTMLElement>('[data-show-deck]');
  const phones = Array.from(gal.querySelectorAll<HTMLElement>('[data-show-phone]'));
  const picks = Array.from(gal.querySelectorAll<HTMLButtonElement>('[data-show-pick]'));
  const caps = Array.from(gal.querySelectorAll<HTMLElement>('[data-show-cap]'));
  const onStage = !!showEl?.classList.contains('show--stage');
  let front = 0;
  let still = reduce();
  let elapsed = 0;
  let seen = false;
  let hovering = false;
  let dragged = false;
  let raf = 0;
  let last = 0;

  const posOf = (i: number) => {
    const n = phones.length;
    const o = (i - front + n) % n;
    if (o === 0) return 'front';
    if (o === 1) return 'next';
    if (o === n - 1) return 'prev';
    if (onStage && o === 2) return 'next2';
    return onStage && o === n - 2 ? 'prev2' : 'back';
  };
  const paint = () =>
    picks.forEach((b, k) =>
      b.querySelector<HTMLElement>('.show__bar i')?.style.setProperty('--p', k === front ? String(Math.min(1, elapsed / DWELL)) : '0'),
    );
  const choose = (i: number) => {
    front = (i + phones.length) % phones.length;
    phones.forEach((ph, k) => {
      ph.dataset.pos = posOf(k);
      ph.tabIndex = k === front ? 0 : -1;
    });
    picks.forEach((b, k) => {
      b.classList.toggle('is-on', k === front);
      b.setAttribute('aria-pressed', String(k === front));
    });
    caps.forEach((c, k) => c.classList.toggle('is-on', k === front));
    elapsed = 0;
    paint();
  };
  // The first real choice stops them going round by themselves, for good.
  const stop = () => {
    still = true;
    showEl?.classList.add('is-still');
    cancelAnimationFrame(raf);
    raf = 0;
  };
  const tick = (now: number) => {
    raf = 0;
    if (still || !seen) return;
    const dt = last ? Math.min(100, now - last) : 0;
    last = now;
    const resting = hovering || viewer.isOpen() || document.hidden || !!showEl?.contains(document.activeElement);
    if (!resting) {
      elapsed += dt;
      if (elapsed >= DWELL) choose(front + 1);
      else paint();
    }
    raf = requestAnimationFrame(tick);
  };
  const run = () => {
    if (still || raf) return;
    last = 0;
    raf = requestAnimationFrame(tick);
  };

  if (showEl && deck && phones.length) {
    if (still) showEl.classList.add('is-still');
    picks.forEach((b, i) =>
      b.addEventListener('click', (e) => {
        if (e.isTrusted) stop();
        choose(i);
      }),
    );
    showEl.addEventListener('pointerenter', () => (hovering = true));
    showEl.addEventListener('pointerleave', () => {
      hovering = false;
      deck.style.setProperty('--rx', '0deg');
      deck.style.setProperty('--ry', '0deg');
    });
    // On the stage the arrow keys go round too, and so does a swipe across it.
    const stage = deck.parentElement;
    if (onStage && stage) {
      showEl.addEventListener('keydown', (e) => {
        if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
        e.preventDefault();
        stop();
        const docked = picks.includes(document.activeElement as HTMLButtonElement);
        choose(front + (e.key === 'ArrowRight' ? 1 : -1));
        (docked ? picks : phones)[front].focus({ preventScroll: true });
      });
      let from: number | null = null;
      stage.addEventListener('pointerdown', (e) => (from = e.isPrimary ? e.clientX : null));
      stage.addEventListener('pointercancel', () => (from = null));
      stage.addEventListener('pointerup', (e) => {
        if (from === null) return;
        const dx = e.clientX - from;
        from = null;
        if (Math.abs(dx) < 40) return;
        dragged = true;
        setTimeout(() => (dragged = false), 60);
        stop();
        choose(front + (dx < 0 ? 1 : -1));
      });
    }
    // The stage leans toward the pointer.
    if (stage && matchMedia('(hover: hover) and (pointer: fine)').matches && !reduce()) {
      let pending = 0;
      stage.addEventListener('pointermove', (e) => {
        if (pending) return;
        pending = requestAnimationFrame(() => {
          pending = 0;
          const r = stage.getBoundingClientRect();
          const x = (e.clientX - r.left) / r.width - 0.5;
          const y = (e.clientY - r.top) / r.height - 0.5;
          deck.style.setProperty('--ry', `${(x * 10).toFixed(2)}deg`);
          deck.style.setProperty('--rx', `${(-y * 8).toFixed(2)}deg`);
        });
      });
    }
    // Each time they come into view (the tab chosen, the sheet opened), they come up together
    // and fan out, the one in front first.
    new IntersectionObserver(
      ([e]) => {
        const was = seen;
        seen = e.isIntersecting;
        if (!seen || was) return;
        if (!reduce()) {
          phones.forEach((ph) => ph.style.setProperty('--d', ph.dataset.pos === 'front' ? '0' : '1'));
          deck.classList.add('is-gathered');
          void deck.offsetWidth;
          deck.classList.remove('is-gathered');
          deck.classList.add('is-fanning');
          setTimeout(() => deck.classList.remove('is-fanning'), 1200);
        }
        run();
      },
      { threshold: 0.25 },
    ).observe(deck);
    sheet?.addEventListener('close', () => choose(0));
  }

  // ---------- Every picture opens the viewer; a phone behind comes round first ----------
  items.forEach((item, i) =>
    item.addEventListener('click', (e) => {
      e.preventDefault();
      if (dragged) return;
      const k = item.dataset.showPhone;
      if (k !== undefined && Number(k) !== front) {
        if (e.isTrusted) stop();
        return choose(Number(k));
      }
      viewer.open(i);
    }),
  );

  // ---------- The tiles ease in, one after another, as they come into view ----------
  const grid = gal.querySelector<HTMLElement>('[data-gal-grid]');
  if (grid) {
    let shown = false;
    new IntersectionObserver(
      ([e]) => {
        const was = shown;
        shown = e.isIntersecting;
        if (!shown || was || reduce()) return;
        Array.from(grid.children).forEach((cell, k) =>
          (cell as HTMLElement).animate([{ opacity: 0, transform: 'translateY(18px)' }, { opacity: 1, transform: 'none' }], {
            duration: 520,
            delay: k * 45,
            easing: EASE_OUT,
            fill: 'backwards',
          }),
        );
      },
      { threshold: 0.15 },
    ).observe(grid);
  }
});

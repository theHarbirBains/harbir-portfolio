// The Projects ring (ProjectCarousel.astro): glass cards round a ring, one in front. `pos` is how
// far the ring has turned, in cards (0: the first in front); every card's place follows from it:
// its angle round the ring, how far back it sits, how dim it is, whether it's seen at all.
// Turning settles on a spring that starts wherever the ring is and at whatever speed it's
// already turning, so a drag hands its throw straight over and a press mid-turn carries on
// without a jolt. A drag follows the finger 1:1 (the ring caught where it is), then lands on the
// card nearest where the throw was heading; a trackpad's sideways swipe turns it too. Three are
// seen at a time: the one in front and one either side. Under Reduce Motion it changes at once,
// and a swipe only says which way. It hands back what the grid of all of them (projectGrid.ts)
// needs: its cards, a way to draw it again once it's shown, and a way to open a project's sheet
// from wherever it was chosen.

import { frameLoop, prefersReducedMotion } from './frame';
import { closeSheet, openSheet, wireSheet } from './sheet';

// Degrees between neighbours round the ring, and the spring's response (s).
const STEP = 34;
const RESPONSE = 0.5;

export type Ring = {
  stage: HTMLElement;
  cards: HTMLElement[];
  /** Measures and draws it again (once it's shown after being hidden). */
  refresh: () => void;
  /** Opens project i's sheet, growing out of `from` and shrinking back into it. */
  open: (i: number, from: HTMLElement) => void;
  /** Says something to a screen reader (its live region). */
  say: (text: string) => void;
};

export function runRing(root: HTMLElement): Ring | undefined {
  const stage = root.querySelector<HTMLElement>('[data-ring-stage]');
  const cards = Array.from(root.querySelectorAll<HTMLElement>('[data-pcard]'));
  const sheets = Array.from(root.querySelectorAll<HTMLDialogElement>('[data-psheet]'));
  const status = root.querySelector<HTMLElement>('[data-ring-status]');
  const nameEl = root.querySelector<HTMLElement>('[data-ring-name]');
  const kindEl = root.querySelector<HTMLElement>('[data-ring-kind]');
  const n = cards.length;
  if (!stage || n === 0) return;
  const reduce = prefersReducedMotion();
  const names = cards.map((c) => c.dataset.name ?? '');
  const kinds = cards.map((c) => c.dataset.kind ?? '');

  // The ring's size follows a card's.
  let W = 300;
  let R = 525;
  const spacing = () => W * 0.72; // a drag of this far turns it one card
  const measure = () => {
    W = cards[0].offsetWidth || W;
    R = W * 1.75;
  };
  // How far round a card is still seen: three at a time (fully the one in front and one either
  // side), gone well before the back (with few cards, before the one straight behind, so it's
  // never seen changing sides).
  const fullTo = Math.min(1, n / 2 - 1);
  const goneAt = Math.min(1.85, n / 2 - 0.15);
  // Where card i is from the front, going round the shorter way.
  const around = (d: number) => {
    const w = ((d % n) + n) % n;
    return w >= n / 2 ? w - n : w;
  };
  const index = (p: number) => ((Math.round(p) % n) + n) % n;

  let pos = 0;
  let vel = 0;
  let target = 0;
  let moving = false;
  let front = -1;

  const setFront = (f: number) => {
    front = f;
    cards.forEach((c, i) => {
      const on = i === f;
      c.classList.toggle('is-front', on);
      c.setAttribute('aria-hidden', on ? 'false' : 'true');
      c.querySelector('[data-pexpand]')?.setAttribute('tabindex', on ? '0' : '-1');
    });
    if (nameEl) nameEl.textContent = names[f];
    if (kindEl) kindEl.textContent = kinds[f];
  };

  const render = () => {
    cards.forEach((c, i) => {
      const d = around(i - pos);
      const ad = Math.abs(d);
      const a = (d * STEP * Math.PI) / 180;
      const seen = ad <= fullTo ? 1 : Math.max(0, 1 - (ad - fullTo) / Math.max(0.01, goneAt - fullTo));
      // Round the ring, and back a little more as it leaves the front, so the front one stands out.
      const z = R * (Math.cos(a) - 1) - Math.min(1, ad) * W * 0.2;
      c.style.transform = `translate3d(${(R * Math.sin(a)).toFixed(1)}px, 0, ${z.toFixed(1)}px) rotateY(${(d * STEP).toFixed(2)}deg)`;
      c.style.opacity = seen.toFixed(3);
      c.style.visibility = seen <= 0.001 ? 'hidden' : '';
      c.style.zIndex = String(100 - Math.round(ad * 10));
      c.style.setProperty('--dim', Math.min(1, ad).toFixed(3));
      c.style.setProperty('--front', Math.max(0, 1 - ad * 2).toFixed(3));
    });
    const f = index(pos);
    if (f !== front) setFront(f);
  };

  // ---------- Turning ----------
  const omega = (2 * Math.PI) / RESPONSE;
  let zeta = 1;
  let last = 0;
  const spin = frameLoop(
    (ms) => {
      const dt = last ? Math.min(0.05, (ms - last) / 1000) : 1 / 60;
      last = ms;
      vel += (omega * omega * (target - pos) - 2 * zeta * omega * vel) * dt;
      pos += vel * dt;
      if (Math.abs(target - pos) < 0.0005 && Math.abs(vel) < 0.01) {
        pos = target = index(target);
        vel = 0;
        moving = false;
      }
      render();
    },
    { canRun: () => moving, onStop: () => (last = 0) },
  );

  /** Turns to `to` (in cards), from wherever it is; `speed` (cards a second) carries a throw in. */
  const turnTo = (to: number, speed?: number, damping = 1) => {
    target = to;
    const f = index(to);
    if (status) status.textContent = `${names[f]}, ${f + 1} of ${n}`;
    if (reduce) {
      pos = target = f;
      vel = 0;
      render();
      return;
    }
    if (speed !== undefined) vel = speed;
    zeta = damping;
    moving = true;
    spin();
  };
  const step = (dir: number) => turnTo(Math.round(target) + dir);
  const bringRound = (i: number) => turnTo(Math.round(target) + around(i - Math.round(target)));
  // Caught where it is (a drag or a swipe interrupts a turn).
  const hold = () => {
    moving = false;
    vel = 0;
    target = pos;
  };

  root.querySelector('[data-ring-prev]')?.addEventListener('click', () => step(-1));
  root.querySelector('[data-ring-next]')?.addEventListener('click', () => step(1));
  stage.addEventListener('keydown', (e) => {
    if (e.target !== stage) return;
    if (e.key === 'ArrowLeft') step(-1);
    else if (e.key === 'ArrowRight') step(1);
    else if (e.key === 'Enter' || e.key === ' ') open(front);
    else return;
    e.preventDefault();
  });

  // ---------- A drag or swipe ----------
  let pid = -1;
  let x0 = 0;
  let y0 = 0;
  let pos0 = 0;
  let lastX = 0;
  let lastT = 0;
  let speed = 0;
  let decided = false;
  let dragging = false;
  stage.addEventListener('pointerdown', (e) => {
    if (e.button !== 0 || (e.target as Element).closest('[data-pexpand]')) return;
    pid = e.pointerId;
    x0 = lastX = e.clientX;
    y0 = e.clientY;
    lastT = performance.now();
    speed = 0;
    decided = false;
    dragging = false;
  });
  stage.addEventListener('pointermove', (e) => {
    if (e.pointerId !== pid) return;
    if (!decided) {
      const dx = e.clientX - x0;
      const dy = e.clientY - y0;
      if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
      decided = true;
      dragging = Math.abs(dx) > Math.abs(dy);
      if (!dragging) {
        pid = -1;
        return;
      }
      stage.setPointerCapture(pid);
      stage.classList.add('is-dragging');
      hold();
      pos0 = pos;
      x0 = lastX = e.clientX;
    }
    const now = performance.now();
    const v = -((e.clientX - lastX) / spacing()) / (Math.max(1, now - lastT) / 1000);
    speed = speed * 0.5 + v * 0.5;
    lastX = e.clientX;
    lastT = now;
    if (!reduce) {
      pos = pos0 - (e.clientX - x0) / spacing();
      render();
    }
  });
  stage.addEventListener('pointerup', (e) => {
    if (e.pointerId !== pid) return;
    pid = -1;
    if (dragging) {
      dragging = false;
      stage.classList.remove('is-dragging');
      if (reduce) {
        const dx = e.clientX - x0;
        if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1);
        return;
      }
      // Held still before letting go: no throw.
      if (performance.now() - lastT > 90) speed = 0;
      // Where the throw was heading (as a scroll decelerates), then the card nearest it.
      const heading = pos + speed * 0.2;
      turnTo(Math.max(pos - 3, Math.min(pos + 3, Math.round(heading))), speed, 0.82);
      return;
    }
    if (decided) return;
    // A tap: the card in front opens; another comes round to the front.
    const card = (e.target as Element).closest<HTMLElement>('[data-pcard]');
    if (!card) return;
    const i = Number(card.dataset.pcard);
    if (i === front && Math.abs(target - pos) < 0.2) open(i);
    else bringRound(i);
  });
  stage.addEventListener('pointercancel', (e) => {
    if (e.pointerId !== pid) return;
    pid = -1;
    if (dragging) turnTo(Math.round(pos));
    dragging = false;
    stage.classList.remove('is-dragging');
  });
  // A trackpad's sideways swipe turns it, then it settles on the nearest card.
  let wheelRest = 0;
  stage.addEventListener(
    'wheel',
    (e) => {
      if (reduce || Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      hold();
      pos += e.deltaX / spacing();
      render();
      clearTimeout(wheelRest);
      wheelRest = window.setTimeout(() => turnTo(Math.round(pos)), 140);
    },
    { passive: false },
  );

  // ---------- A project's sheet (sheet.ts), from a card or from the grid ----------
  let openIndex = -1;
  let openFrom: HTMLElement = cards[0];
  function open(i: number, from: HTMLElement = cards[i]) {
    const sheet = sheets[i];
    if (!sheet || openIndex !== -1) return;
    openIndex = i;
    openFrom = from;
    openSheet(sheet, from.getBoundingClientRect(), reduce);
  }
  const close = () => {
    const sheet = sheets[openIndex];
    if (sheet) closeSheet(sheet, openFrom.getBoundingClientRect(), reduce);
  };
  sheets.forEach((sheet) => wireSheet(sheet, close, () => (openIndex = -1)));
  root.querySelectorAll<HTMLButtonElement>('[data-pexpand]').forEach((b) =>
    b.addEventListener('click', (e) => {
      e.stopPropagation();
      const i = Number(b.dataset.pexpand);
      if (i === front) open(i);
      else bringRound(i);
    }),
  );

  const refresh = () => {
    measure();
    render();
  };
  new ResizeObserver(refresh).observe(stage);
  refresh();

  return {
    stage,
    cards,
    refresh,
    open,
    say: (text) => {
      if (status) status.textContent = text;
    },
  };
}

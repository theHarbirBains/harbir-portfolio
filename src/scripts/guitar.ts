// Guitar's stage (GuitarScene.astro): his videos going round, their sound, and the strings.
import { frameLoop, prefersReducedMotion } from './frame';

document.querySelectorAll<HTMLElement>('[data-guitar]').forEach((root) => {
  const stage = root.querySelector<HTMLElement>('[data-guitar-stage]');
  const phones = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-guitar-phone]'));
  const films = phones.map((p) => p.querySelector('video')!);
  const picks = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-guitar-pick]'));
  const sound = root.querySelector<HTMLButtonElement>('[data-guitar-sound]');
  const sheet = root.closest('dialog');
  const n = phones.length;
  if (!stage || !sound || !n) return;
  const still = prefersReducedMotion();
  let at = 0;
  let loud = false;
  let inView = false;

  // ---------- The strings ----------
  const strings = Array.from(root.querySelectorAll<SVGPathElement>('[data-guitar-string]')).map((el, k) => ({
    el,
    y: Number(el.dataset.guitarString),
    swing: 0,
    from: 0,
    // Lower strings are slower.
    speed: 58 - k * 6,
  }));
  const ring = frameLoop(
    () => {
      const now = performance.now();
      for (const s of strings) {
        if (!s.swing) continue;
        const t = (now - s.from) / 1000;
        const a = t < 0 ? 0 : s.swing * Math.exp(-t * 3.4) * Math.cos(t * s.speed);
        if (t > 0 && s.swing * Math.exp(-t * 3.4) < 0.05) s.swing = 0;
        s.el.setAttribute('d', `M0 ${s.y} Q50 ${(s.y + (s.swing ? a * 2 : 0)).toFixed(2)} 100 ${s.y}`);
      }
    },
    { canRun: () => strings.some((s) => s.swing) },
  );
  // (How far it swings is in hundredths of the stage's height, as its place is.)
  const pluck = (k: number, swing: number, wait = 0) => {
    if (still) return;
    strings[k].swing = swing;
    strings[k].from = performance.now() + wait;
    ring();
  };
  const strum = () => strings.forEach((_, k) => pluck(k, 1.7, k * 38));
  let y0: number | null = null;
  root.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    const r = stage.getBoundingClientRect();
    const y = ((e.clientY - r.top) / r.height) * 100;
    if (y0 !== null) strings.forEach((s, k) => (y0! - s.y) * (y - s.y) < 0 && pluck(k, Math.min(2.6, 0.9 + Math.abs(y - y0!) * 0.25)));
    y0 = y;
  });
  root.addEventListener('pointerleave', () => (y0 = null));

  // ---------- The videos ----------
  const sync = () => {
    const f = films[at];
    f.muted = !loud;
    if (inView && !document.hidden && (!still || loud)) f.play().catch(() => undefined);
    else f.pause();
  };
  const paint = frameLoop(
    () => {
      const f = films[at];
      picks.forEach((p, k) => {
        const bar = p.querySelector('i');
        if (bar) bar.style.transform = `scaleX(${k === at && f.duration ? f.currentTime / f.duration : 0})`;
      });
    },
    { canRun: () => !films[at].paused },
  );
  films.forEach((f, i) => {
    f.addEventListener('play', paint);
    f.addEventListener('ended', () => i === at && show(at + 1));
  });
  const show = (to: number) => {
    const was = at;
    at = (to + n) % n;
    phones.forEach((p, i) => {
      const o = (i - at + n) % n;
      p.dataset.pos = o === 0 ? 'on' : o === 1 ? 'next' : o === n - 1 ? 'prev' : o === 2 ? 'next2' : o === n - 2 ? 'prev2' : 'far';
      p.tabIndex = o ? -1 : 0;
      if (o) films[i].pause();
    });
    if (at !== was) {
      films[at].currentTime = 0;
      strum();
    }
    sync();
    paint();
  };
  const setSound = (on: boolean) => {
    loud = on;
    sound.classList.toggle('is-on', on);
    sound.setAttribute('aria-pressed', String(on));
    sync();
  };

  let swiped = false;
  phones.forEach((p, i) =>
    p.addEventListener('click', () => {
      if (swiped) return;
      if (i !== at) show(i);
      else setSound(!loud);
    }),
  );
  picks.forEach((p, i) => p.addEventListener('click', () => show(i)));
  sound.addEventListener('click', () => setSound(!loud));
  root.addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const onPhone = phones.includes(document.activeElement as HTMLButtonElement);
    show(at + (e.key === 'ArrowRight' ? 1 : -1));
    if (onPhone) phones[at].focus({ preventScroll: true });
  });
  let x0: number | null = null;
  stage.addEventListener('pointerdown', (e) => (x0 = e.isPrimary ? e.clientX : null));
  stage.addEventListener('pointercancel', () => (x0 = null));
  stage.addEventListener('pointerup', (e) => {
    if (x0 === null) return;
    const dx = e.clientX - x0;
    x0 = null;
    if (Math.abs(dx) < 36) return;
    swiped = true;
    setTimeout(() => (swiped = false), 60);
    show(at + (dx < 0 ? 1 : -1));
  });

  new IntersectionObserver(
    ([e]) => {
      const was = inView;
      inView = e.isIntersecting;
      if (inView && !was) strum();
      sync();
    },
    { threshold: 0.35 },
  ).observe(stage);
  document.addEventListener('visibilitychange', sync);
  sheet?.addEventListener('close', () => {
    inView = false;
    setSound(false);
    show(0);
    films.forEach((f) => (f.currentTime = 0));
  });
});

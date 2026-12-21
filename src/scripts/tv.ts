// The TV over his desk (SetupTv.astro): his projects, one after another.
// How long a project stays on (ms).
const STAY = 5200;

document.querySelectorAll<HTMLElement>('[data-tv]').forEach((tv) => {
  const slides = Array.from(tv.querySelectorAll<HTMLElement>('[data-tv-slide]'));
  const bars = Array.from(tv.querySelectorAll<HTMLElement>('[data-tv-bar]'));
  const n = slides.length;
  if (n < 2) return;
  let at = 0;
  let inView = false;
  let clock: Animation | null = null;

  // The bar of the one on fills as its time passes, and it's the clock: when it's full, the next.
  const sync = () => {
    if (inView && !document.hidden) clock?.play();
    else clock?.pause();
  };
  const start = () => {
    clock?.cancel();
    clock = bars[at].animate([{ transform: 'scaleX(0)' }, { transform: 'none' }], { duration: STAY, fill: 'forwards' });
    clock.onfinish = next;
    sync();
  };
  const next = () => {
    at = (at + 1) % n;
    slides.forEach((s, i) => {
      const o = (i - at + n) % n;
      s.dataset.pos = o === 0 ? 'on' : o === 1 ? 'next' : o === n - 1 ? 'prev' : 'far';
    });
    start();
  };

  document.addEventListener('visibilitychange', sync);
  new IntersectionObserver(
    ([e]) => {
      inView = e.isIntersecting;
      if (inView && !clock) start();
      else sync();
    },
    { threshold: 0.4 },
  ).observe(tv);
});

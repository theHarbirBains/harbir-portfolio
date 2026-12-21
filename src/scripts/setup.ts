// His desk (Setup.astro): its monitors coming on, and each one's picture opening out of it.
import { clamp, onScrollFrame, prefersReducedMotion } from './frame';

// How much of a photo's height a monitor shows (a 16:9 screen, a 3:4 photo).
const SHOWS = 0.42;

document.querySelectorAll<HTMLElement>('[data-setup]').forEach((root) => {
  const cam = root.querySelector<HTMLElement>('[data-setup-cam]');
  const monitors = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-setup-monitor]'));
  const photos = Array.from(root.querySelectorAll<HTMLElement>('[data-setup-open]'));
  const phone = matchMedia('(max-width: 639px)');
  let open = -1;
  let timer = 0;

  // Where a photo stands open (over its monitor, inside the screen's edges), and what lays it
  // back over the monitor's screen.
  const place = (i: number) => {
    const photo = photos[i];
    const box = root.getBoundingClientRect();
    const screen = monitors[i].getBoundingClientRect();
    const [w, h] = [photo.offsetWidth, photo.offsetHeight];
    const middle = screen.left + screen.width / 2 - box.left;
    const x = clamp(middle - w / 2, 14, Math.max(14, box.width - w - 14));
    const focus = Number(photo.dataset.focus);
    const shut = screen.width / w;
    photo.style.setProperty('--x', `${x.toFixed(1)}px`);
    photo.style.setProperty('--shut', shut.toFixed(4));
    photo.style.setProperty('--dx', `${(middle - x - w / 2).toFixed(1)}px`);
    const seen = (focus + SHOWS / 2 - 0.5) * h * shut;
    photo.style.setProperty('--dy', `${(screen.top + screen.height / 2 - box.top - (photo.offsetTop + h / 2) - seen).toFixed(1)}px`);
    photo.style.setProperty('--cut-top', `${(focus * 100).toFixed(1)}%`);
    photo.style.setProperty('--cut-foot', `${((1 - focus - SHOWS) * 100).toFixed(1)}%`);
  };

  const show = (i: number) => {
    window.clearTimeout(timer);
    if (i === open) return;
    if (i !== -1) {
      place(i);
      // It leaves from its screen, wherever that is now.
      if (!photos[i].classList.contains('is-open')) void photos[i].offsetWidth;
    }
    open = i;
    photos.forEach((p, k) => {
      p.classList.toggle('is-open', k === i);
      p.setAttribute('aria-hidden', String(k !== i));
    });
    monitors.forEach((m, k) => {
      m.classList.toggle('is-on', k === i);
      m.setAttribute('aria-expanded', String(k === i));
    });
    root.classList.toggle('has-open', i !== -1);
  };
  // A beat before it shuts, so crossing from one monitor to the next never flickers.
  const shutSoon = () => {
    window.clearTimeout(timer);
    timer = window.setTimeout(() => show(-1), 90);
  };

  let pointer = '';
  let shutAt = 0;
  monitors.forEach((m, i) => {
    m.addEventListener('pointerenter', (e) => {
      if (e.pointerType === 'mouse') show(i);
    });
    m.addEventListener('pointerleave', (e) => {
      if (e.pointerType === 'mouse') shutSoon();
    });
    m.addEventListener('pointerdown', (e) => (pointer = e.pointerType));
    m.addEventListener('focus', () => {
      if (m.matches(':focus-visible')) show(i);
    });
    m.addEventListener('blur', shutSoon);
    // A tap opens it and another shuts it; under a mouse it's open already.
    m.addEventListener('click', (e) => {
      // The tap that shut an open photo, landing on the monitor behind it, doesn't open that one.
      if (performance.now() - shutAt < 500) return;
      const byKey = e.detail === 0;
      if (!byKey && pointer === 'mouse') return show(i);
      show(open === i ? -1 : i);
    });
  });
  // On a phone the monitors are small: a tap anywhere on the desk is the nearest one's.
  root.addEventListener('click', (e) => {
    if (!phone.matches || (e.target as Element).closest('[data-setup-monitor], [data-setup-open]')) return;
    const far = (m: HTMLElement) => {
      const r = m.getBoundingClientRect();
      return Math.hypot(e.clientX - r.left - r.width / 2, e.clientY - r.top - r.height / 2);
    };
    monitors.reduce((a, b) => (far(b) < far(a) ? b : a)).click();
  });
  document.addEventListener('pointerdown', (e) => {
    if (open === -1 || (e.target as Element).closest?.('[data-setup-monitor]')) return;
    show(-1);
    shutAt = performance.now();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && open !== -1) show(-1);
  });
  window.addEventListener('resize', () => show(-1), { passive: true });

  // His photos come on once enough of it is in view; one left open shuts as it's scrolled away.
  new IntersectionObserver(
    ([e]) => {
      if (e.isIntersecting) root.classList.add('is-awake');
      else show(-1);
    },
    { threshold: 0.35 },
  ).observe(root);

  // The camera: a little closer as it arrives, easing back to take in the room.
  if (cam && !prefersReducedMotion())
    onScrollFrame(() => {
      const r = root.getBoundingClientRect();
      if (r.bottom < -100 || r.top > innerHeight + 100) return;
      const p = clamp((innerHeight - r.top) / (innerHeight * 0.5 + r.height * 0.6));
      cam.style.transform = `scale(${(1.14 - 0.14 * (1 - Math.pow(1 - p, 2))).toFixed(4)})`;
    });
});

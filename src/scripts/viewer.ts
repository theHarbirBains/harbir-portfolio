// The viewer a set of pictures opens in (Viewer.astro), over their sheet. Each item is a link to its
// picture: data-full, data-alt, data-title, data-line. The arrows, the arrow
// keys or a swipe step through; Escape, its close button or a click round it shuts it, the sheet
// staying open.

const EASE = 'cubic-bezier(0.16, 1, 0.3, 1)';
const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

interface Options {
  sheet?: HTMLDialogElement | null;
  /** After it shuts, with the item last looked at (where the focus goes, unless this says). */
  onShut?: (item: HTMLElement) => void;
}

export function wireViewer(viewer: HTMLElement, items: HTMLElement[], { sheet, onShut }: Options = {}) {
  const part = <T extends HTMLElement>(name: string) => viewer.querySelector<T>(`[data-viewer-${name}]`)!;
  const img = part<HTMLImageElement>('img');
  const count = part('count');
  const title = part('title');
  const line = part('line');
  // Over the whole sheet, out of anything in it that would hold a fixed box to its own size.
  sheet?.querySelector('[data-sheet-frame]')?.append(viewer);

  const loaded = new Set<string>();
  let at = -1;
  const load = (i: number) => {
    const url = items[(i + items.length) % items.length].dataset.full;
    if (!url || loaded.has(url)) return;
    loaded.add(url);
    new Image().src = url;
  };
  const show = (i: number, dir = 0) => {
    at = (i + items.length) % items.length;
    const item = items[at];
    const { full = '', alt = '' } = item.dataset;
    const want = at;
    // The picture already on the page at once, then the full one once it's here.
    img.src = item.querySelector('img')?.currentSrc || full;
    img.alt = alt;
    const hi = new Image();
    hi.src = full;
    hi.decode()
      .catch(() => undefined)
      .then(() => {
        if (at === want) img.src = full;
      });
    count.textContent = `${at + 1} / ${items.length}`;
    title.textContent = item.dataset.title ?? '';
    line.textContent = item.dataset.line ?? '';
    load(at + 1);
    load(at - 1);
    if (dir && !reduce()) {
      img.animate([{ opacity: 0, transform: `translateX(${dir * 28}px)` }, { opacity: 1, transform: 'none' }], {
        duration: 340,
        easing: EASE,
      });
    }
  };
  const step = (dir: number) => show(at + dir, dir);

  const open = (i: number) => {
    viewer.hidden = false;
    show(i);
    part('close').focus({ preventScroll: true });
    if (reduce()) return;
    viewer.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 220, easing: 'ease-out' });
    img.animate([{ opacity: 0, transform: 'scale(0.94) translateY(12px)' }, { opacity: 1, transform: 'none' }], {
      duration: 420,
      easing: EASE,
    });
  };
  const shut = () => {
    if (at === -1) return;
    const back = items[at];
    at = -1;
    viewer.hidden = true;
    if (onShut) onShut(back);
    else back.focus({ preventScroll: true });
  };

  viewer.querySelectorAll<HTMLElement>('[data-viewer-step]').forEach((b) =>
    b.addEventListener('click', () => step(Number(b.dataset.viewerStep))),
  );
  part('close').addEventListener('click', shut);
  let swiped = false;
  viewer.addEventListener('click', (e) => {
    if (swiped) return void (swiped = false);
    const t = e.target as HTMLElement;
    if (t === viewer || t.classList.contains('viewer__fig')) shut();
  });
  viewer.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      step(e.key === 'ArrowRight' ? 1 : -1);
    } else if (e.key === 'Tab') {
      const stops = Array.from(viewer.querySelectorAll<HTMLElement>('button'));
      const k = stops.indexOf(document.activeElement as HTMLElement);
      e.preventDefault();
      stops[e.shiftKey ? (k <= 0 ? stops.length - 1 : k - 1) : (k + 1) % stops.length].focus();
    }
  });
  // A swipe across it.
  let x0: number | null = null;
  viewer.addEventListener('pointerdown', (e) => (x0 = e.isPrimary ? e.clientX : null));
  viewer.addEventListener('pointerup', (e) => {
    if (x0 === null) return;
    const dx = e.clientX - x0;
    x0 = null;
    if (Math.abs(dx) <= 48) return;
    swiped = true;
    setTimeout(() => (swiped = false), 0);
    step(dx < 0 ? 1 : -1);
  });
  // Escape while it's up goes back to the pictures, never closing the sheet.
  sheet?.addEventListener(
    'cancel',
    (e) => {
      if (at === -1) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      shut();
    },
    { capture: true },
  );
  sheet?.addEventListener('close', () => {
    at = -1;
    viewer.hidden = true;
  });

  return { open, isOpen: () => at !== -1 };
}

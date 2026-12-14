// Shared helpers for the page's scroll-driven code: one requestAnimationFrame per frame, at most,
// however many scroll, resize or font events arrive.

export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

export const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Runs `fn` now, then once per animation frame whenever the page scrolls, resizes or its fonts load. */
export function onScrollFrame(fn: () => void, { onResize }: { onResize?: () => void } = {}) {
  let queued = false;
  const run = () => {
    queued = false;
    fn();
  };
  const queue = () => {
    if (!queued) {
      queued = true;
      requestAnimationFrame(run);
    }
  };
  window.addEventListener('scroll', queue, { passive: true });
  window.addEventListener(
    'resize',
    () => {
      onResize?.();
      queue();
    },
    { passive: true },
  );
  document.fonts?.ready.then(() => {
    onResize?.();
    queue();
  });
  run();
  return queue;
}

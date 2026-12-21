// Shared helpers for the page's moving parts: one requestAnimationFrame per frame, at most,
// however many scroll, resize or font events arrive, and loops that run only while they should.

/** The site's ease for things arriving (--ease-out), for animations made in a script. */
export const EASE_OUT = 'cubic-bezier(0.16, 1, 0.3, 1)';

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

/**
 * A requestAnimationFrame loop that runs only while `canRun()` holds. It returns its start: call
 * it whenever the loop may be able to run again (it does nothing if it's running or can't run).
 * Each frame calls `step` with the frame's time; on the first frame `canRun()` fails, the loop
 * stops, calling `onStop`, until it's started again.
 */
export function frameLoop(
  step: (ms: number) => void,
  { canRun = () => true, onStop }: { canRun?: () => boolean; onStop?: () => void } = {},
) {
  let frame = 0;
  const tick = (ms: number) => {
    frame = 0;
    if (!canRun()) {
      onStop?.();
      return;
    }
    frame = requestAnimationFrame(tick);
    step(ms);
  };
  return () => {
    if (!frame && canRun()) frame = requestAnimationFrame(tick);
  };
}

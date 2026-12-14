// A sliding pill highlight that moves like liquid: the edge in front leaves first and quickly, the
// edge behind follows a beat later, so the pill stretches towards where it's going and gathers
// itself as it lands. Used by the top nav and the project tabs (CSS: `.liquid` in global.css).

/** Moves `hl` to cover `left` to `left + width` (px, in its container); `instant` skips the slide. */
export function slidePill(hl: HTMLElement, left: number, width: number, instant = false) {
  const prev = Number(hl.dataset.left);
  const right = left + width;
  if (instant || Number.isNaN(prev) || hl.dataset.left === undefined) {
    hl.style.transition = 'none';
    hl.style.setProperty('--hl-l', `${left}px`);
    hl.style.setProperty('--hl-r', `${right}px`);
    void hl.offsetWidth;
    hl.style.transition = '';
  } else if (left !== prev) {
    // Further to go, a little longer to get there; never slower than it reads as a response.
    const far = Math.min(1, Math.abs(left - prev) / 400);
    const lead = 0.3 + far * 0.08;
    const trail = 0.46 + far * 0.14;
    const forward = left > prev;
    hl.style.setProperty('--d-l', `${forward ? trail : lead}s`);
    hl.style.setProperty('--d-r', `${forward ? lead : trail}s`);
    hl.style.setProperty('--hl-l', `${left}px`);
    hl.style.setProperty('--hl-r', `${right}px`);
  } else {
    hl.style.setProperty('--hl-r', `${right}px`);
  }
  hl.dataset.left = String(left);
}

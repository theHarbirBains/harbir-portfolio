// A sheet (Sheet.astro): a native modal dialog over the whole screen, the screen behind dimmed and
// softened and the page holding still (html.has-sheet), growing out of what opened it (0.56s, easing
// out; its words come in once it's nearly grown, so they never show squeezed) and shrinking back
// into it as it closes: its round close button, Escape, or a click outside it. Under Reduce Motion
// it simply shows and goes. A job's sheet (carousel.ts) and the resume's (resume.ts) are each one.
// Its parts: [data-sheet-frame] grows, [data-sheet-content] holds its words, [data-sheet-panel]
// scrolls, [data-close] closes it.

import { EASE_OUT, prefersReducedMotion } from './frame';

const SHRINK = 'cubic-bezier(0.65, 0, 0.35, 1)';
const SHRINK_MS = 380;

// What finishes a closing sheet at once, while it's shrinking away.
const closing = new WeakMap<HTMLDialogElement, () => void>();

const part = (sheet: HTMLDialogElement, name: string) => sheet.querySelector<HTMLElement>(`[data-sheet-${name}]`);

// The transform that puts the frame (at `at`) over `over`.
const onto = (at: DOMRect, over: DOMRect) =>
  `translate(${over.left - at.left}px, ${over.top - at.top}px) scale(${over.width / at.width}, ${over.height / at.height})`;

/** Opens it, growing out of `from` (where what opened it is on the screen). */
export function openSheet(sheet: HTMLDialogElement, from: DOMRect, reduce: boolean) {
  document.documentElement.classList.add('has-sheet');
  sheet.showModal();
  part(sheet, 'panel')?.scrollTo(0, 0);
  const frame = part(sheet, 'frame');
  if (reduce || !frame) return;
  frame.animate([{ transform: onto(frame.getBoundingClientRect(), from), opacity: 0.5 }, { transform: 'none', opacity: 1 }], {
    duration: 560,
    easing: EASE_OUT,
  });
  part(sheet, 'content')?.animate([{ opacity: 0, transform: 'translateY(14px)' }, { opacity: 1, transform: 'none' }], {
    duration: 420,
    delay: 220,
    easing: EASE_OUT,
    fill: 'backwards',
  });
}

/** Closes it, shrinking back into `to` (where what opened it is now). */
export function closeSheet(sheet: HTMLDialogElement, to: DOMRect, reduce: boolean) {
  if (!sheet.open || sheet.classList.contains('is-closing')) return;
  const frame = part(sheet, 'frame');
  const content = part(sheet, 'content');
  if (reduce || !frame) return sheet.close();
  sheet.classList.add('is-closing');
  content?.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 160, fill: 'forwards' });
  const shrink = frame.animate([{ transform: 'none', opacity: 1 }, { transform: onto(frame.getBoundingClientRect(), to), opacity: 0 }], {
    duration: SHRINK_MS,
    easing: SHRINK,
    fill: 'forwards',
  });
  const done = () => {
    if (!closing.delete(sheet)) return;
    sheet.close();
    sheet.classList.remove('is-closing');
    frame.getAnimations().forEach((a) => a.cancel());
    content?.getAnimations().forEach((a) => a.cancel());
  };
  closing.set(sheet, done);
  shrink.onfinish = done;
  // It's gone by then whatever its animation does: one left behind would cover the whole page unseen.
  setTimeout(done, SHRINK_MS + 120);
}

/** Its ways out all close it the same way (`close`); `onClosed` runs once it's gone. */
export function wireSheet(sheet: HTMLDialogElement, close: () => void, onClosed?: () => void) {
  sheet.querySelector('[data-close]')?.addEventListener('click', close);
  // Escape.
  sheet.addEventListener('cancel', (e) => {
    e.preventDefault();
    close();
  });
  // A click outside the sheet itself (on the dimmed screen round it). While it's shrinking away it
  // still covers the page, so a click then finishes it and goes to what's under it.
  sheet.addEventListener('click', (e) => {
    const finish = closing.get(sheet);
    if (finish) {
      finish();
      const under = document.elementFromPoint(e.clientX, e.clientY);
      return void (under instanceof HTMLElement && under.click());
    }
    const frame = part(sheet, 'frame');
    if (frame && !frame.contains(e.target as Node)) close();
  });
  sheet.addEventListener('close', () => {
    document.documentElement.classList.remove('has-sheet');
    onClosed?.();
  });
}

/** Cards that each open their own sheet (the first card the first sheet, and so on), growing out of
 *  the card and shrinking back into it. */
export function cardsOpenSheets(cards: HTMLElement[], sheets: HTMLDialogElement[]) {
  const reduce = prefersReducedMotion();
  let open = -1;
  const close = () => {
    if (open !== -1) closeSheet(sheets[open], cards[open].getBoundingClientRect(), reduce);
  };
  sheets.forEach((sheet) => wireSheet(sheet, close, () => (open = -1)));
  cards.forEach((card, i) =>
    card.addEventListener('click', () => {
      if (open !== -1 || !sheets[i]) return;
      open = i;
      openSheet(sheets[i], card.getBoundingClientRect(), reduce);
    }),
  );
}

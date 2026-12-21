// He comes down from the opening page into About (his ask). His cutout there and his photo here are the
// same shot, so as the page scrolls he stays on the screen, glides over to where he stands in the
// photo and shrinks to its size, and once he's on himself the room fades in round him, as it was.
//   0 to `landed`          he's carried (Arrival.astro, fixed over the page), the hero's own him hidden
//   `landed` to `settled`  he stands in the photo's frame, the room coming in behind him
// Only transforms, opacity and masks move. Under Reduce Motion, or without the script, the photo is
// simply there and the hero's him fades with the rest of it (scripts/hero.ts).
import { clamp, onScrollFrame, prefersReducedMotion } from './frame';

// Where the cutout (570 by 1056) stands in the photo (928 by 1104), in the photo's own size.
const IN_PHOTO = { left: 210 / 928, top: 48 / 1104, width: 570 / 928 };
// How long the room takes to come in, as a share of the screen scrolled.
const ROOM = 0.17;

const ease = (t: number) => t * t * (3 - 2 * t);
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

const me = document.querySelector<HTMLElement>('[data-me]');
const carried = document.querySelector<HTMLElement>('[data-arrival]');
const photo = document.querySelector<HTMLElement>('[data-arrive-at]');
if (me && carried && photo && !prefersReducedMotion()) run(me, carried, photo);

function run(me: HTMLElement, carried: HTMLElement, photo: HTMLElement) {
  document.documentElement.classList.add('has-arrival');
  const stage = me.closest<HTMLElement>('[data-stage]')!;
  const chapter = photo.closest<HTMLElement>('.chapter')!;
  const side = photo.closest<HTMLElement>('.chapter__side')!;
  const column = side.parentElement!;
  let landed = 1;
  let settled = 2;
  // Him in the photo, on the screen, at the moment he lands.
  let there = { left: 0, top: 0, width: 0 };

  const measure = () => {
    const screen = stage.offsetHeight;
    const box = photo.getBoundingClientRect();
    // Its place on the page, wherever its column is held as it's read (it's sticky on a wide screen).
    const top = column.getBoundingClientRect().top + window.scrollY + box.top - side.getBoundingClientRect().top;
    // It's all there by the time a link to About would stop.
    const px = (name: 'scrollMarginTop' | 'scrollPaddingTop', el: Element) => parseFloat(getComputedStyle(el)[name]) || 0;
    const stop = chapter.getBoundingClientRect().top + window.scrollY - px('scrollMarginTop', chapter) - px('scrollPaddingTop', document.documentElement);
    settled = Math.max(2, stop - 12);
    landed = Math.max(1, settled - screen * ROOM);
    there = {
      left: box.left + box.width * IN_PHOTO.left,
      top: top - landed + box.height * IN_PHOTO.top,
      width: box.width * IN_PHOTO.width,
    };
  };

  const render = () => {
    const y = Math.max(0, window.scrollY);
    const p = clamp(y / landed);
    const flying = y > 0 && p < 1;
    me.style.visibility = y > 0 ? 'hidden' : '';
    carried.style.visibility = flying ? 'visible' : 'hidden';
    photo.classList.toggle('has-landed', p >= 1);
    photo.classList.toggle('has-settled', y >= settled);
    photo.style.setProperty('--room', ease(clamp((y - landed) / (settled - landed))).toFixed(3));
    if (!flying) return;
    // From where he stands on the opening page (the cursor's shift and all), as if it hadn't scrolled.
    const from = me.getBoundingClientRect();
    const e = ease(p);
    // Across first, so he's clear of the words by the time they're read.
    const left = mix(from.left, there.left, ease(clamp(p / 0.74)));
    // Down, then caught by the page as it goes by: he leaves at rest and lands at its own speed.
    const top = mix(from.top + y, there.top, e) - (p * p * p - p * p) * landed * 0.4;
    const scale = mix(1, there.width / from.width, e);
    carried.style.width = `${from.width.toFixed(2)}px`;
    carried.style.transform = `translate3d(${left.toFixed(2)}px, ${top.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`;
    // His foot fades out on the opening page; in the photo he's whole.
    carried.style.setProperty('--whole', ease(clamp((p - 0.35) / 0.6)).toFixed(3));
  };

  measure();
  onScrollFrame(render, { onResize: measure });
}

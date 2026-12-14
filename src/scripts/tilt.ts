// Anything marked [data-tilt] leans towards the cursor in 3D, a few degrees at most, and settles
// back when the cursor leaves. Only with a mouse or trackpad, and never under Reduce Motion.

import { prefersReducedMotion } from './frame';

const MAX_DEG = 5;

if (!prefersReducedMotion() && matchMedia('(hover: hover) and (pointer: fine)').matches) {
  for (const el of document.querySelectorAll<HTMLElement>('[data-tilt]')) {
    let raf = 0;
    let x = 0;
    let y = 0;
    const apply = () => {
      raf = 0;
      el.style.setProperty('--rx', `${(-y * MAX_DEG).toFixed(2)}deg`);
      el.style.setProperty('--ry', `${(x * MAX_DEG).toFixed(2)}deg`);
    };
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      x = ((e.clientX - r.left) / r.width) * 2 - 1;
      y = ((e.clientY - r.top) / r.height) * 2 - 1;
      el.classList.add('is-tilting');
      if (!raf) raf = requestAnimationFrame(apply);
    });
    el.addEventListener('pointerleave', () => {
      el.classList.remove('is-tilting');
      x = 0;
      y = 0;
      if (!raf) raf = requestAnimationFrame(apply);
    });
  }
}

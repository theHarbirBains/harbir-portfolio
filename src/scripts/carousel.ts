// The jobs carousel (JobCarousel.astro): one card in front, the ones either side behind it. The
// arrows, the dots, the arrow keys, a tap on a card behind, or a swipe bring another to the front,
// going round (after the last comes the first). A swipe follows the finger, then settles on the
// card it was thrown towards. What he did and learned there shows under the row.

export function runCarousel(root: HTMLElement) {
  const track = root.querySelector<HTMLElement>('[data-track]');
  const cards = Array.from(root.querySelectorAll<HTMLElement>('[data-job]'));
  const details = Array.from(root.querySelectorAll<HTMLElement>('[data-detail]'));
  const dots = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-go]'));
  const status = root.querySelector<HTMLElement>('[data-status]');
  const n = cards.length;
  if (!track || n === 0) return;

  let active = 0;
  const names = cards.map((c) => c.dataset.layer ?? '');

  const show = (to: number, announce = true) => {
    active = ((to % n) + n) % n;
    cards.forEach((c, i) => {
      // Where it sits from the front, going round: -1 just behind on the left, 1 on the right.
      let k = (i - active + n) % n;
      if (k > n / 2) k -= n;
      c.dataset.pos = k === 0 ? 'active' : k === -1 ? 'prev' : k === 1 ? 'next' : 'away';
      c.setAttribute('aria-hidden', k === 0 ? 'false' : 'true');
    });
    details.forEach((d, i) => d.classList.toggle('is-on', i === active));
    dots.forEach((d, i) => (i === active ? d.setAttribute('aria-current', 'true') : d.removeAttribute('aria-current')));
    if (announce && status) status.textContent = `${names[active]}, ${active + 1} of ${n}`;
  };

  root.querySelectorAll<HTMLButtonElement>('[data-step]').forEach((b) =>
    b.addEventListener('click', () => show(active + Number(b.dataset.step))),
  );
  dots.forEach((d) => d.addEventListener('click', () => show(Number(d.dataset.go))));
  root.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') show(active - 1);
    else if (e.key === 'ArrowRight') show(active + 1);
    else return;
    e.preventDefault();
  });

  // A swipe: the row follows the finger (1:1 once it's clearly sideways), then a throw or a long
  // enough drag brings the next one round. A tap on a card behind brings it to the front.
  let startX = 0;
  let startY = 0;
  let lastX = 0;
  let lastT = 0;
  let speed = 0;
  let dragging = false;
  let decided = false;
  let pointer = -1;
  track.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    pointer = e.pointerId;
    startX = lastX = e.clientX;
    startY = e.clientY;
    lastT = performance.now();
    speed = 0;
    dragging = false;
    decided = false;
  });
  track.addEventListener('pointermove', (e) => {
    if (e.pointerId !== pointer) return;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    if (!decided) {
      if (Math.abs(dx) < 10 && Math.abs(dy) < 10) return;
      decided = true;
      dragging = Math.abs(dx) > Math.abs(dy);
      if (!dragging) return;
      track.setPointerCapture(e.pointerId);
      track.classList.add('is-dragging');
    }
    if (!dragging) return;
    const now = performance.now();
    speed = (e.clientX - lastX) / Math.max(1, now - lastT);
    lastX = e.clientX;
    lastT = now;
    track.style.transform = `translate3d(${dx}px, 0, 0)`;
  });
  const end = (e: PointerEvent) => {
    if (e.pointerId !== pointer) return;
    pointer = -1;
    if (dragging) {
      const dx = e.clientX - startX;
      track.classList.remove('is-dragging');
      track.style.transform = '';
      // Thrown, or dragged a fair way: the next one round that way.
      if (Math.abs(speed) > 0.45 || Math.abs(dx) > track.clientWidth * 0.12) show(active + (dx < 0 ? 1 : -1));
      dragging = false;
      return;
    }
    if (decided) return;
    const card = (e.target as HTMLElement).closest<HTMLElement>('[data-job]');
    if (card && card.dataset.pos !== 'active') show(Number(card.dataset.job));
  };
  track.addEventListener('pointerup', end);
  track.addEventListener('pointercancel', (e) => {
    if (e.pointerId !== pointer) return;
    pointer = -1;
    dragging = false;
    track.classList.remove('is-dragging');
    track.style.transform = '';
  });

  // Its drawings only move while it's on screen.
  new IntersectionObserver(([e]) => root.classList.toggle('is-live', e.isIntersecting), { rootMargin: '10% 0px' }).observe(
    root,
  );

  show(0, false);
}

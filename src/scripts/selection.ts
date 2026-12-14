// A design-tool selection frame that follows what the visitor points at.
// Mouse: hover. Keyboard: focus. Touch: the element crossing the middle of the screen as they scroll.
// The frame and its tags are decoration (aria-hidden); the content never depends on them.

type Options = {
  frame: HTMLElement;
  scope: ParentNode;
  selector: string;
  /** Position the frame inside this element instead of the page. */
  container?: HTMLElement;
  /** Space between an element and its frame, in px. */
  pad?: number;
  /** Cycle through the targets every n ms while nobody is pointing (respects Reduce Motion). */
  cycle?: number;
  /** A progress line for the cycle: it runs once per step, and goes when the cycle stops. */
  progress?: HTMLElement;
  /** On touch screens, select what crosses the middle of the screen as they scroll. */
  scrollSelect?: boolean;
};

const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function createSelection(opts: Options) {
  const { frame, scope, selector } = opts;
  const tag = frame.querySelector<HTMLElement>('.sel__tag');
  const dims = frame.querySelector<HTMLElement>('.sel__dims');
  let current: HTMLElement | null = null;
  let hideTimer = 0;
  let cycleTimer = 0;
  let pointing = false;

  const targets = () => Array.from(scope.querySelectorAll<HTMLElement>(selector));

  function place(el: HTMLElement) {
    const r = el.getBoundingClientRect();
    const pad = Number(el.dataset.pad ?? opts.pad ?? 10);
    let x: number;
    let y: number;
    if (opts.container) {
      const c = opts.container.getBoundingClientRect();
      x = r.left - c.left;
      y = r.top - c.top;
    } else {
      x = r.left + window.scrollX;
      y = r.top + window.scrollY;
    }
    frame.style.transform = `translate(${Math.round(x - pad)}px, ${Math.round(y - pad)}px)`;
    frame.style.width = `${Math.round(r.width + pad * 2)}px`;
    frame.style.height = `${Math.round(r.height + pad * 2)}px`;
    if (tag) tag.textContent = el.dataset.layer ?? '';
    if (dims) dims.textContent = `${Math.round(r.width)} × ${Math.round(r.height)}`;
  }

  function select(el: HTMLElement) {
    window.clearTimeout(hideTimer);
    if (el === current && frame.classList.contains('is-on')) return;
    const appearing = !frame.classList.contains('is-on');
    if (appearing || reduceMotion()) {
      // Appear in place, then fade in: never fly in from the corner.
      frame.classList.add('is-jump');
      place(el);
      void frame.offsetWidth;
      frame.classList.remove('is-jump');
      frame.classList.add('is-on');
    } else {
      place(el);
    }
    current?.classList.remove('is-selected');
    el.classList.add('is-selected');
    current = el;
  }

  // Keyboard focus inside the selected element keeps it selected.
  const holdsFocus = () => {
    const a = document.activeElement;
    return !!current && a instanceof HTMLElement && current.contains(a) && a.matches(':focus-visible');
  };

  function clear(delay = 140) {
    window.clearTimeout(hideTimer);
    hideTimer = window.setTimeout(() => {
      if (holdsFocus()) return;
      frame.classList.remove('is-on');
      current?.classList.remove('is-selected');
      current = null;
    }, delay);
  }

  const within = (node: EventTarget | null) =>
    node instanceof Element ? (node.closest(selector) as HTMLElement | null) : null;
  const inScope = (el: HTMLElement | null): el is HTMLElement =>
    !!el && (scope === document || (scope as Element).contains(el));

  scope.addEventListener('pointerover', (e) => {
    const ev = e as PointerEvent;
    if (ev.pointerType === 'touch') return;
    const t = within(ev.target);
    if (inScope(t)) {
      pointing = true;
      select(t);
    }
  });
  scope.addEventListener('pointerout', (e) => {
    const ev = e as PointerEvent;
    if (ev.pointerType === 'touch') return;
    const from = within(ev.target);
    const to = within(ev.relatedTarget);
    // Only leaving the selected element clears it (a pointer moved by scrolling elsewhere doesn't).
    if (from && from === current && from !== to && !inScope(to)) {
      pointing = false;
      if (opts.cycle) return; // the cycle carries on from here
      clear();
    }
  });
  scope.addEventListener('focusin', (e) => {
    const t = within(e.target);
    if (inScope(t)) select(t);
  });
  scope.addEventListener('focusout', (e) => {
    const to = within((e as FocusEvent).relatedTarget);
    if (!inScope(to) && !opts.cycle) clear();
  });

  // Keep the frame on its element when the layout moves.
  const reposition = () => {
    if (!current) return;
    frame.classList.add('is-jump');
    place(current);
    void frame.offsetWidth;
    frame.classList.remove('is-jump');
  };
  window.addEventListener('resize', reposition, { passive: true });
  document.fonts?.ready.then(reposition);

  // Touch screens have no hover: select what crosses the middle of the screen.
  if (opts.scrollSelect && window.matchMedia('(hover: none)').matches) {
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries.filter((en) => en.isIntersecting).pop();
        if (hit) select(hit.target as HTMLElement);
        else if (current && !entries.some((en) => en.target === current && en.isIntersecting)) {
          const stillIn = targets().some((t) => {
            const r = t.getBoundingClientRect();
            const mid = window.innerHeight / 2;
            return r.top < mid && r.bottom > mid;
          });
          if (!stillIn) clear(60);
        }
      },
      { rootMargin: '-48% 0px -48% 0px' },
    );
    targets()
      .filter((t) => t.closest('[data-scroll-select]'))
      .forEach((t) => io.observe(t));
  }

  // A board that demonstrates itself: it moves from one decision to the next. It yields to the
  // visitor: it holds while pointed at or off screen, and stops for good on a real click.
  if (opts.cycle) {
    const list = targets();
    let i = 0;
    const host = opts.container ?? (scope as HTMLElement);
    const bar = opts.progress;
    let visible = true;
    let stopped = false;

    const runBar = (on: boolean) => {
      if (!bar) return;
      bar.classList.remove('is-running');
      if (on) {
        void bar.offsetWidth;
        bar.classList.add('is-running');
      }
    };
    const step = () => {
      const held = pointing || !visible || document.hidden;
      runBar(!held && !stopped);
      if (held || stopped || list.length === 0) return;
      select(list[i % list.length]);
      i++;
    };
    const start = () => {
      window.clearInterval(cycleTimer);
      if (reduceMotion()) {
        if (!current && list[0]) select(list[0]);
        bar?.classList.add('is-stopped');
        return;
      }
      bar?.style.setProperty('--cycle', `${opts.cycle}ms`);
      cycleTimer = window.setInterval(step, opts.cycle);
    };

    host.addEventListener('pointerenter', () => runBar(false));
    host.addEventListener('pointerleave', () => {
      pointing = false;
      i = current ? list.indexOf(current) + 1 : i;
    });
    host.addEventListener('pointerdown', (e) => {
      if (!e.isTrusted || stopped) return;
      stopped = true;
      window.clearInterval(cycleTimer);
      runBar(false);
      bar?.classList.add('is-stopped');
    });
    new IntersectionObserver(([en]) => {
      visible = en.isIntersecting;
    }).observe(host);

    // First selection once the page has settled.
    window.setTimeout(() => {
      step();
      start();
    }, 900);
  }

  return { select, clear };
}

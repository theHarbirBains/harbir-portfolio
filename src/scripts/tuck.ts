// A side hustle's photo tucking away as its tabs are looked through (HustleSheet.astro).
// His photo tucks away as its sheet's tabs are looked through: a tab chosen, or the words
// scrolled. The words take the whole sheet, gliding over to where the photo was; back at the top
// of the sheet, scrolled up to, it returns. Each time the sheet opens it's there again.
document.querySelectorAll<HTMLElement>('[data-tuck]').forEach((photo) => {
  const sheet = photo.closest('dialog');
  const panel = sheet?.querySelector<HTMLElement>('[data-sheet-panel]');
  const words = sheet?.querySelector<HTMLElement>('[data-sheet-content]');
  const tabs = sheet?.querySelector<HTMLElement>('[data-ptabs]');
  if (!sheet || !panel || !words) return;
  // Beside the words only from here up (the styles); on a narrow screen it scrolls away by itself.
  const beside = matchMedia('(min-width: 860px)');
  let tucked = false;
  let changed = 0;
  let last = 0;

  const tuck = (on: boolean) => {
    if (on === tucked || (on && !beside.matches)) return;
    const from = words.getBoundingClientRect().left;
    tucked = on;
    changed = performance.now();
    // Always something to scroll, so there's a way back up to the photo.
    if (on && tabs) tabs.style.minHeight = `${panel.clientHeight - 60}px`;
    sheet.classList.toggle('is-tucked', on);
    const dx = from - words.getBoundingClientRect().left;
    last = panel.scrollTop;
    if (!dx || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    words.animate(
      [
        { transform: `translateX(${dx}px)`, opacity: 0 },
        { opacity: 1, offset: 0.7 },
        { transform: 'none', opacity: 1 },
      ],
      { duration: 620, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' },
    );
  };

  // Before the tab itself answers (SheetTabs.astro), so it measures the sheet as it will be.
  tabs?.addEventListener(
    'click',
    (e) => {
      if ((e.target as Element).closest('[data-ptab]')) tuck(true);
    },
    { capture: true },
  );
  tabs?.addEventListener(
    'keydown',
    (e) => {
      if ((e.target as Element).closest('[data-ptab]') && /^(Arrow(Left|Right)|Home|End)$/.test(e.key)) tuck(true);
    },
    { capture: true },
  );
  panel.addEventListener(
    'scroll',
    () => {
      const y = panel.scrollTop;
      const up = y < last;
      last = y;
      if (performance.now() - changed < 700) return;
      if (!tucked && y > 48) tuck(true);
      else if (tucked && up && y < 4) tuck(false);
    },
    { passive: true },
  );
  beside.addEventListener('change', () => tuck(false));
  sheet.addEventListener('close', () => {
    tucked = false;
    last = 0;
    sheet.classList.remove('is-tucked');
  });
});

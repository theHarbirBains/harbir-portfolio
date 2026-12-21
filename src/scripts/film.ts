// His film told in stages (Film.astro): the stage it's at, the rail filling, and going to one.
document.querySelectorAll<HTMLElement>('[data-film]').forEach((root) => {
  const video = root.querySelector<HTMLVideoElement>('[data-film-video]');
  const stages = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-film-stage]'));
  const fills = Array.from(root.querySelectorAll<HTMLElement>('[data-film-fill]'));
  if (!video) return;
  const starts = stages.map((s) => Number(s.dataset.filmStage));
  const byItself = () => !matchMedia('(prefers-reduced-motion: reduce)').matches;
  let inView = false;
  let frame = 0;

  // Where it's got to, on the rail.
  const paint = () => {
    const t = video.currentTime;
    const at = Math.max(0, starts.findLastIndex((s) => t >= s));
    stages.forEach((s, i) => {
      const end = starts[i + 1] ?? (video.duration || starts[i] + 1);
      const done = i < at ? 1 : i > at ? 0 : Math.min(1, (t - starts[i]) / (end - starts[i]));
      fills[i].style.transform = `scaleY(${done})`;
      s.classList.toggle('is-past', i < at);
      s.classList.toggle('is-on', i === at);
      if (i === at) s.setAttribute('aria-current', 'step');
      else s.removeAttribute('aria-current');
    });
  };
  const run = () => {
    paint();
    frame = video.paused ? 0 : requestAnimationFrame(run);
  };

  const sync = () => {
    if (inView && byItself() && !document.hidden) video.play().catch(() => undefined);
    else video.pause();
  };
  video.addEventListener('play', () => {
    if (!frame) run();
  });
  video.addEventListener('seeked', paint);
  stages.forEach((s, i) =>
    s.addEventListener('click', () => {
      // (Where it isn't playing by itself, it has to be fetched to show that part.)
      video.preload = 'auto';
      // Just past its cut, so the stage before never flashes.
      video.currentTime = starts[i] ? starts[i] + 0.05 : 0;
      paint();
      sync();
    }),
  );
  new IntersectionObserver(
    ([e]) => {
      inView = e.isIntersecting;
      sync();
    },
    { threshold: 0.3 },
  ).observe(video);
  document.addEventListener('visibilitychange', sync);
  root.closest('dialog')?.addEventListener('close', () => {
    video.pause();
    video.currentTime = 0;
    paint();
  });
  paint();
});

// The little silent loops (Reel.astro): each plays only while it's on screen, from where it left off;
// never under Reduce Motion, where its first frame stays.
const loops = document.querySelectorAll<HTMLVideoElement>('[data-part-video]');
const reduce = matchMedia('(prefers-reduced-motion: reduce)');

const seen = new IntersectionObserver(
  (entries) =>
    entries.forEach(({ target, isIntersecting }) => {
      const video = target as HTMLVideoElement;
      if (isIntersecting && !reduce.matches) video.play().catch(() => undefined);
      else video.pause();
    }),
  { threshold: 0.2 },
);
loops.forEach((video) => seen.observe(video));
reduce.addEventListener('change', () => {
  if (reduce.matches) loops.forEach((video) => video.pause());
});

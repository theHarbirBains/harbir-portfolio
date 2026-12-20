// A project's pictures, straight from its folder: src/assets/projects/<its id>/ (progresso,
// sdm, stockflow, rahimstudios-site). Drop the images in and they show in its Gallery tab, in the
// order of their file names (01-…, 02-…, numbers sorted as numbers), each captioned from its name:
// "03-workout-history.png" reads "Workout history", unless the project's `pictures` (site.ts) give
// it a title, a line and its place. One named cover.* is its cover instead: the picture on its tile
// and across the top of its sheet, in place of the drawing.
import type { ImageMetadata } from 'astro';

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/projects/*/*.{png,jpg,jpeg,webp,avif}', {
  eager: true,
});

/** A picture: its file, its name without the extension (`name`, what a project's `pictures` list
 *  matches it by) and the caption read from that name. */
export type Shot = { src: ImageMetadata; name: string; caption: string };

const fileName = (path: string) => path.split('/').pop() ?? '';
const isCover = (path: string) => /^cover\./i.test(fileName(path));

// "03-workout-history.png" → "Workout history"; a name that's only a number has no caption.
const captionOf = (path: string) => {
  const words = fileName(path)
    .replace(/\.[^.]+$/, '')
    .replace(/^\d+[\s._-]*/, '')
    .replace(/[-_]+/g, ' ')
    .trim();
  return words ? words[0].toUpperCase() + words.slice(1) : '';
};

const inFolder = (id: string) =>
  Object.entries(files)
    .filter(([path]) => path.includes(`/projects/${id}/`))
    .sort(([a], [b]) => fileName(a).localeCompare(fileName(b), undefined, { numeric: true }));

/** Its gallery's pictures, in order. */
export const shotsFor = (id: string): Shot[] =>
  inFolder(id)
    .filter(([path]) => !isCover(path))
    .map(([path, mod]) => ({ src: mod.default, name: fileName(path).replace(/\.[^.]+$/, ''), caption: captionOf(path) }));

/** Its cover, if its folder has one. */
export const coverFor = (id: string): ImageMetadata | undefined => inFolder(id).find(([path]) => isCover(path))?.[1].default;

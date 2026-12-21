// A project's pictures: the files are its folder's (src/assets/projects/<its id>/), the words and the order
// its own `pictures` list's (projects/). To add one, drop the file in and add it to the list; a name in
// the list with no file stops the build.
import { getImage } from 'astro:assets';
import type { ImageMetadata } from 'astro';
import type { Project } from './types';

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/projects/*/*.{png,jpg,jpeg,webp,avif}', {
  eager: true,
});

/** One of a project's pictures, by its file's name (without the extension). */
export function pictureFile(project: string, name: string): ImageMetadata {
  const path = Object.keys(files).find((p) => p.includes(`/projects/${project}/${name}.`));
  if (!path) throw new Error(`src/assets/projects/${project} has no picture called "${name}"`);
  return files[path].default;
}

/** A picture as its gallery shows it: `full` is what the viewer opens. */
export type Picture = { src: ImageMetadata; full: string; title: string; line: string; alt: string; featured: boolean };

/** All of a project's, in the order it lists them. */
export const picturesOf = (project: Project): Promise<Picture[]> =>
  Promise.all(
    project.pictures.map(async ({ file, title, line, featured = false }) => {
      const src = pictureFile(project.id, file);
      const full = await getImage({ src, width: Math.min(src.width, 2000), format: 'webp' });
      return { src, full: full.src, title, line, alt: `${project.name}: ${title}`, featured };
    }),
  );

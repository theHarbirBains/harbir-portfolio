# Working on this site

Harbir's portfolio (Astro, static). Product facts and the rules the copy must keep are in PRODUCT.md.

## Motion skills

Installed 2026-12-14 for his user account (`~/.claude/skills`), so they work here and in any project:

- **motion-design** (LottieFiles, MIT): for anything that moves on the page. It covers timing, easing,
  choreography and ambient loops. The site's ambient motion follows it: the opening sunset's moving
  clouds (`src/scripts/clouds.ts`), the night sky's floating specks (`src/scripts/sky.ts`), and the
  opening page's scroll choreography (`src/scripts/hero.ts`).
- **motion-video** (risingjerry/motion-skill, MIT): for motion-graphics videos rendered from code, such as
  a promo for Progresso or for the portfolio. It works storyboard first, then renders a 4K MP4. It isn't
  for the live site. It was renamed from `motion` so it never shadows the Progresso project's own
  `motion` skill. Its instructions are in Chinese, and it answers in English.

On this PC:

- Run Python as `python`, not `python3` (that points at a Python that isn't installed).
- ffmpeg came from winget. New terminals have it; an old one needs restarting.
- Blender (3D product shots) and the macOS-only silhouette tool aren't installed. Neither is needed for 2D
  or browser-3D motion.

Rules for motion here:

- Animate only transforms and opacity.
- Everything respects `prefers-reduced-motion`.
- Loops pause once they're off screen.

## The resume

The opening page's Resume opens a sheet showing the resume's page as a picture (a phone can't show a
PDF inside a page). Whenever `public/Harbir-Bains-Resume.pdf` changes, make the picture again so the
two match: `pip install pypdfium2 pillow`, then `python tools/resume-page.py`.

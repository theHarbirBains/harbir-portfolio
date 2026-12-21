# Harbir Bains — portfolio

Personal site: the home page, the Progresso case study and a 404, built with [Astro](https://astro.build).

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # static site in dist/
npm run check    # type check
```

- Everything the site says is in `src/data/`, a file for each part of it: `person.ts`, `jobs.ts`,
  `projects/` (a file each), `hustles.ts` and `toolkit.ts`; `types.ts` has their shapes.
- What works each part of the page is in `src/scripts/`, named for it; the shared pieces are `frame.ts`
  (motion), `sheet.ts` (anything that opens over the page), `pill.ts` and `viewer.ts`.
- The pictures on his desk's screens are made by `tools/desk.py`, the resume's by `tools/resume-page.py`.
- The resume download is `public/Harbir-Bains-Resume.pdf` (the phone number is removed).
- `PRODUCT.md` holds the facts the site has to stay true to. `DESIGN.md` holds the design system.

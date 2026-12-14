# Harbir Bains — portfolio

Personal site: the home page, the Progresso case study and a 404, built with [Astro](https://astro.build).

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # static site in dist/
npm run check    # type check
```

- Everything the site says is in `src/data/site.ts`.
- The resume download is `public/Harbir-Bains-Resume.pdf` (the phone number is removed).
- To add a Progresso screen recording, replace the P mark inside `.phone` in `src/pages/index.astro`.
- `PRODUCT.md` holds the facts the site has to stay true to. `DESIGN.md` holds the design system.

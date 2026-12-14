---
version: 1
slug: "src-pages-index-astro"
primary_target: "src/pages/index.astro"
related_targets: ["src/pages/progresso.astro"]
---

## Scope

The home page (`src/pages/index.astro`): hero, About, Experience (one section per job), Side hustles (one section per hustle), Work and Contact. Also the Progresso case study (`src/pages/progresso.astro`). Mode: Experience. A portfolio where the work leads from the first viewport.

## Audience, job, action

Recruiters and hiring managers skimming for 30 seconds, often on a phone. The job is to understand who Harbir is and how he thinks. The action is emailing him or downloading his resume (no phone number anywhere). Proof is only PRODUCT.md's evidence. Screens, a photo and project links are missing for now, and their places are marked for Harbir to fill.

## Direction contract

THESIS: The page is a design canvas: whatever the visitor points at gets selected, so Harbir's product decisions are framed, labelled and inspectable, like work laid out on a Framer board. It refuses the developer-portfolio default of a dark hero over a grid of tech-badge cards.

OWN-WORLD: Victoria's Framer-portfolio language turned dark, at Harbir's ask. A charcoal canvas, an off-white heavy grotesk set huge and tight, and electric-blue selection frames with square handles and layer-name tags. Highlighter-yellow and off-white pills, flat raised tiles, a tilted sticker card laid over the name, a giant word cropped at the foot, and a floating menu pill.

STORY: A recruiter learns who Harbir is in one line, watches Progresso's decisions get selected one by one, skims his other work and experience, then emails him or downloads his resume.

FIRST VIEWPORT: "Harbir Bains" set huge in two lines at the left, inside a blue selection frame with its live size. Harbir's cut-out stands to its right on desktop and below it on a phone, and never covers any of his name (his call, 2026-12-13). The cut-out is the default; a blurred-background photo stays switchable (`hero.photo` in site.ts). Hovering him (tapping on a phone) paints his blueprint inside a circle that follows the cursor: a line drawing traced from his own photo on a blueprint grid. The line "Developer by craft. Designer by mindset." sits bottom left, with "Computer science graduate, building for the people behind the screen." under it. The Email and Resume pills sit under that and in the top bar, with the hint under them. The tilted Progresso card sits bottom right. A translucent pill nav at top centre (bottom on a phone) slides its blue highlight to the section you're in.

MOTION (added 2026-12-13, after Harbir's reference video, in the site's own look): the hero's depth parallax (the name drifts up faster than he does), chapter titles that grow into place and stay pinned beside their sections with an index that lights the one you're reading, a timeline whose dots light up as each job or hustle arrives, folders that open with their pages fanning out, "Progresso" sliding across the screen before the Work chapter flips into Progresso's own ground, and tabs whose highlight slides between projects. Reduce Motion keeps the lights and the flip; nothing moves.

FORM: Pinned whole by the user. seed: none (pinned). His words, quoted in full:
- the world: "https://dribbble.com/victoria_framer — I like this but lets do it dark themed";
- the motion: "Use the animation style in this video to do for my website";
- the hero: "I've also attached an image of myself you can use for the main page", then "the image of me should not cover my full name" and, after seeing it blurred, "changed my mind get rid of the background";
- the line: "Use one of these or draw inspiration and change the 'Developer and computer science grad who designs for the person using it.'" (built from his options 1 and 2).

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Memorable moment

The selection frame snaps from one Progresso decision to the next as you move, its tag naming each one ("Decision 01 · Saves as you type").

## Unresolved

- Real screens and recordings: Progresso, StockFlow, SDM World Cup.
- A photo of Harbir.
- The host and the domain.

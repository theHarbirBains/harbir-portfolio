---
name: Harbir Bains
description: A dark design canvas where whatever you point at gets selected, framed and named.
colors:
  canvas: "#1b1b1d"
  tile: "#242427"
  tile-2: "#2e2e32"
  tile-3: "#38383d"
  line: "#38383d"
  float: "#2c2c30"
  float-hover: "#36363b"
  float-line: "#404046"
  ink: "#f3f2ee"
  ink-2: "#b0b0b9"
  ink-3: "#9a9aa4"
  select: "#6a88ff"
  select-fill: "#3b58ee"
  yellow: "#f2d64b"
  on-yellow: "#141411"
  progresso: "#12110f"
typography:
  display-hero:
    fontFamily: "Mona Sans, system-ui, sans-serif"
    fontSize: "clamp(4.25rem, 26.5vw, 8.5rem)"
    fontWeight: 860
    lineHeight: 0.84
    letterSpacing: "-0.045em"
  display-xl:
    fontFamily: "Mona Sans, system-ui, sans-serif"
    fontSize: "clamp(4.25rem, 12.4vw, 12.5rem)"
    fontWeight: 860
    lineHeight: 0.84
    letterSpacing: "-0.04em"
  display-l:
    fontFamily: "Mona Sans, system-ui, sans-serif"
    fontSize: "clamp(3rem, 8.2vw, 7.25rem)"
    fontWeight: 840
    lineHeight: 0.88
    letterSpacing: "-0.04em"
  display-m:
    fontFamily: "Mona Sans, system-ui, sans-serif"
    fontSize: "clamp(2.25rem, 5vw, 4.25rem)"
    fontWeight: 820
    lineHeight: 0.92
    letterSpacing: "-0.035em"
  lede:
    fontFamily: "Mona Sans, system-ui, sans-serif"
    fontSize: "clamp(1.375rem, 2.2vw, 1.875rem)"
    fontWeight: 560
    lineHeight: 1.22
    letterSpacing: "-0.015em"
  body:
    fontFamily: "Mona Sans, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Mona Sans, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 560
    lineHeight: 1.3
    letterSpacing: "0.005em"
  tag:
    fontFamily: "Mona Sans, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "0.005em"
rounded:
  tag: "4px"
  field: "12px"
  tile: "22px"
  pill: "999px"
spacing:
  gutter: "clamp(20px, 4vw, 56px)"
  max: "1440px"
  section: "clamp(96px, 11vw, 168px)"
  section-head: "clamp(40px, 5vw, 72px)"
  tile-pad: "22px"
  grid-gap: "14px"
components:
  pill-yellow:
    backgroundColor: "{colors.yellow}"
    textColor: "{colors.on-yellow}"
    rounded: "{rounded.pill}"
    padding: "0 1.15em"
    height: "44px"
  pill-yellow-hover:
    backgroundColor: "#f7e06a"
  pill-light:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.canvas}"
    rounded: "{rounded.pill}"
    padding: "0 1.15em"
    height: "44px"
  pill-light-hover:
    backgroundColor: "#ffffff"
  pill-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0 1.15em"
    height: "44px"
  pill-ghost-hover:
    backgroundColor: "{colors.tile}"
  pill-sm:
    rounded: "{rounded.pill}"
    padding: "0 0.95em"
    height: "36px"
  chip:
    backgroundColor: "{colors.tile-2}"
    textColor: "{colors.ink-2}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0 0.8em"
    height: "30px"
  tile:
    backgroundColor: "{colors.tile}"
    rounded: "{rounded.tile}"
    padding: "22px"
  selection-tag:
    backgroundColor: "{colors.select-fill}"
    textColor: "#ffffff"
    typography: "{typography.tag}"
    rounded: "{rounded.tag}"
    padding: "3px 7px 4px"
  menu-pill:
    backgroundColor: "{colors.float}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0 10px 0 22px"
    height: "48px"
  menu-pill-hover:
    backgroundColor: "{colors.float-hover}"
---

# Design System: Harbir Bains

## Overview

**Creative North Star: "The Dark Canvas, Selected"**

The site is a design-tool board turned dark. A true charcoal canvas holds flat raised tiles, an off-white heavy grotesk set huge and tight, and one electric-blue selection frame with square handles and a layer-name tag that follows whatever the visitor points at: hover with a mouse, focus with a keyboard, the element crossing mid-screen on a phone. Content is framed, named and measured the way work is on a Framer board, so the product decisions it shows read as inspectable objects rather than paragraphs.

Density is low and scale is high. Display type runs to 12.5rem with tracking near -0.04em and leading under 0.9; everything around it is quiet: tonal tiles a few steps off the canvas, grey ink for secondary text, and two accents with strict jobs (blue selects, yellow acts). Depth comes from tone first and from soft, long, low shadows only on things that float or are laid on top (the menu pill, the tilted sticker card, the board's sketches).

This is a dark take on Victoria's Framer-portfolio language, pinned by Harbir. It refuses the developer-portfolio default of a dark hero over a grid of tech-badge cards.

**Key Characteristics:**
- Charcoal canvas, tiles raised by tone in three steps.
- One selection blue for frames, lines and links; its deeper fill only under white tag text.
- Highlighter yellow for the primary action and for marks of success.
- Mona Sans alone, from 400 to 880, with display type set huge, tight and balanced.
- Pills for actions, chips for facts, frames for focus.
- Motion is an ease-out glide plus a small spring overshoot; nothing moves under Reduce Motion.

## Colors

A near-neutral charcoal ladder with one cool selection blue and one warm highlighter yellow.

### Primary
- **Selection Blue** (select): every selection frame's line and handles, keyboard focus outlines, the caret, the accent colour of native controls, arrow links, the blue half of the hero line, and small strokes in drawn diagrams. It is a line and text colour.
- **Deep Selection Fill** (select-fill): the filled layer tags and live-size readouts on frames, and `::selection`, always under white text. It exists because Selection Blue is too light to carry white.

### Secondary
- **Highlighter Yellow** (yellow): the primary action pill (Email me), the skip link, and small marks of a result (a bracket's champion, a stock badge, a diagram's "Undo"). Text on it is always Ink on Yellow (on-yellow).

### Tertiary
- **Progresso Ground** (progresso): reserved for Progresso's own surfaces, the tilted sticker card and the phone placeholder, matching the app icon's ground. It appears nowhere else.

### Neutral
- **Charcoal Canvas** (canvas): the page itself, and the fill inside frame handles so they read as cut out of it.
- **Tile** (tile): raised surfaces: contact tiles, project tiles, the board's sketches, the ghost pill's hover.
- **Tile 2** (tile-2): surfaces inside a tile (fields, rows, chips, the avatar mark).
- **Tile 3 / Line** (tile-3, line, the same value): the highest tonal step, hairline borders between list rows, the ghost pill's outline.
- **Float / Float Hover / Float Line** (float, float-hover, float-line): the floating menu pill and its panel, one step above the tiles, with their own hover and ring.
- **Ink** (ink): headings, body text, the light pill's fill.
- **Ink 2** (ink-2): secondary text: captions, explanations, chip text.
- **Ink 3** (ink-3): labels, footnotes, icons at rest.

### Named Rules
**The Blue Selects Rule.** Selection Blue means "this is selected, focused or a link". It never fills a button and never appears as decoration; the one text use beyond links is the half-blue, half-white statement line (the hero lede, the contact line, the case study's closing offer).

**The Two Blues Rule.** Lines and text use select; filled tags under white text use select-fill. Never put white text on select.

**The Yellow Acts Rule.** Yellow is for the one primary action on a screen and for marks of a good outcome. A screen has one yellow pill per group of actions, never two.

**The Progresso Ground Rule.** #12110f belongs to Progresso's card and phone alone, so the app reads as its own object laid on the canvas.

## Typography

**Display Font:** Mona Sans (with system-ui, sans-serif), self-hosted variable, weights 200-900.
**Body Font:** Mona Sans, the same family.

**Character:** One grotesk across every role, carried by weight and tracking rather than a second family: 820-880 and tight for display, 560-680 for labels and pills, 400 for reading.

### Hierarchy
- **Hero Name** (860, as wide as its column: min(46vw, 760px) / 5.756 from 980px, the screen less its gutters / 5.76 below, -0.045em, 0.84): his full name on one line. The opening screen is one screen, a full-screen hero after a reference he sent: the sunset (its clouds moving), he on the right (from just under the bar to the foot of the screen, the sun behind him; on a narrow screen its top right), and on the left (the foot on a narrow screen) his name, a letter blurring in at a time as it arrives, over "Developer. Creator. Designer.". As it scrolls away his words and links fade over the first 45% of the screen, he and the sunset by 75%, the sunset moving slower than he does and easing in closer, the night behind coming through (`src/scripts/hero.ts`); at its foot the sunset melts into the night, so it has no edge. About follows straight on: the held screen between them (his name in the middle with a statement and three prints) was taken out at his call (2026-12-20), its photos moved to his desk.
- **Display XL** (860, clamp(4.25rem, 12.4vw, 12.5rem), 0.84): the largest page titles.
- **Display L** (840, clamp(3rem, 8.2vw, 7.25rem), 0.88): a lead section's title (Progresso).
- **Display M** (820, clamp(2.25rem, 5vw, 4.25rem), 0.92): section titles.
- **Lede** (560, clamp(1.375rem, 2.2vw, 1.875rem), 1.22): the one-line introductions under a title, 30-34ch.
- **Body** (400, 1.0625rem, 1.55): reading text, 52-56ch.
- **Label** (560, 0.8125rem, 1.3, +0.005em, Ink 3): definition terms, footnotes, the footer. Sentence case, never uppercase.
- **Tag** (600, 0.75rem, 1.1): layer tags and size readouts on frames; size readouts in tabular figures at 0.6875rem.

Headings h1-h3 default to 800, -0.035em, 0.95 and `text-wrap: balance`; paragraphs use `text-wrap: pretty`.

### Named Rules
**The Tight Display Rule.** Display type is always tracked between -0.035em and -0.045em with leading under 1. Loosening it breaks the poster scale the canvas depends on.

**The No Caps Rule.** No uppercase labels anywhere. Labels are small, grey and in sentence case.

## Layout

Content sits in one wrap: up to 1440px wide, centred, with a fluid gutter (clamp(20px, 4vw, 56px)). Sections are separated by large top padding (clamp(96px, 11vw, 168px)) and open with a head row that puts the title on the left and an optional link on the right, wrapping on small screens, with clamp(40px, 5vw, 72px) below it.

The hero is one column on phones and splits at 980px: the framed name and the lede on the left, the decision board on the right. The tilted sticker card sits over the name's last letters on wide screens and drops to the frame's lower corner below 980px. Long content pages (the case study) use a split layout from 980px: a 4fr title column, sticky 40px from the top, beside 8fr of content (gaps 28px by 64px). Grids of tiles go from one column to two at 720px; project tiles split 7fr 5fr from 900px. Grid gaps are 14px for tiles and 24px for larger blocks.

The page ends on the contact tiles and the footer (no closing word, his call), clear of the menu bar floating at a phone's foot.

## Elevation & Depth

Depth is tonal first. The canvas, tile, tile-2 and tile-3 steps carry almost all layering, and lists divide with 1px hairlines in Line. Shadows exist only for objects that float above the canvas or are laid on top of something, and they are always soft, long and dropped low (large negative spread), never hard or offset.

### Shadow Vocabulary
- **Pill lift** (`box-shadow: 0 10px 24px -12px rgba(0,0,0,0.55)`): a pill on hover, as it rises 2px.
- **Sketch** (`box-shadow: 0 0 0 1px #313136, 0 18px 40px -22px rgba(0,0,0,0.75)`): the board's small drawn tiles.
- **Sticker** (`box-shadow: 0 0 0 1px rgba(243,242,238,0.1), 0 22px 44px -16px rgba(0,0,0,0.75)`): the tilted Progresso card laid over the name.
- **Float** (`box-shadow: 0 0 0 1px var(--float-line), 0 14px 34px -14px rgba(0,0,0,0.7)`): the menu pill; its open panel uses 0 24px 60px -20px rgba(0,0,0,0.75).

### Named Rules
**The Tone Before Shadow Rule.** A surface is raised by moving one tile step, not by a shadow. A shadow means the object floats or is laid on top.

## Shapes

Three radii carry the system: fully round pills (999px) for every action and chip, gently rounded tiles (22px) for surfaces, and small fields (12px) for rows and inputs inside tiles. Layer tags use a near-square 4px. The selection frame itself is square: a 1px box with four 9px square handles (1.5px stroke, canvas fill) at its corners, never rounded. Floating objects round more generously (the menu panel 26px, the sticker 18px, the phone 46px). One object is allowed a tilt: the Progresso sticker at -8deg, easing to -2deg on hover.

## Components

### Buttons (Pills)
Confident and tactile: round, solid, and quick to respond.
- **Shape:** fully round (999px), 44px tall by default, 0.9375rem at 640.
- **Yellow:** the primary action, Highlighter Yellow with Ink on Yellow; lightens to #f7e06a on hover.
- **Light:** the secondary action, Ink fill with Canvas text; pure white on hover.
- **Ghost:** transparent with a 1px inset Line ring and Ink text; fills with Tile and a lighter ring on hover.
- **Small:** 36px tall, 0.875rem, for the top bar and inside tiles (Copy).
- **Hover / Active:** rise 2px on the spring with the pill-lift shadow; press scales to 0.97 in 0.1s. Icons sit at 1.05em beside the label.

### Arrow Link
A text link in Selection Blue at 620 with a trailing arrow that slides 4px on the spring on hover; the text underlines on hover.

### Chips
- **Style:** Tile 2 fill, Ink 2 text, Label type, 30px tall, fully round.
- **State:** none. Chips are facts (a stack, a date), never buttons, and never take hover or a pointer.

### Tiles
- **Corner Style:** 22px.
- **Background:** Tile, flat, no border and no shadow at rest.
- **Internal Padding:** 22px (contact tiles 22px 22px 24px).
- A tile that can be selected carries a `data-layer` name and is framed by the moving selection.

### Static Frame
A design-tool frame drawn around content that is always "selected": a 1px Selection Blue box set out by a fluid pad (clamp(8px, 1vw, 14px)), four square handles, an optional layer tag above its top-left corner, and an optional live size readout centred under it that reports the framed element's real pixel size as the window changes. Used for page titles.

### Moving Selection (signature)
One frame per page that follows the visitor. Any element with `data-layer` is a target; the tag shows its layer name, and `data-pad` overrides the gap (0 for list rows that already have their own padding; 12px by default). It follows hover with a mouse, keyboard focus (and stays while focus is inside), and on touch screens the target crossing the middle of the viewport as they scroll. It glides between targets (transform, width and height over 0.38s ease-out), appears in place with a fade rather than flying in, handles settle on the spring, and the selected element gets `is-selected` (its secondary text brightens to Ink). It is decoration, `aria-hidden`, and nothing depends on it.

### Decision Board (signature)
Progresso's board (in its sheet in the Projects grid): a dot grid (1.1px dots on a 22px pitch, masked to fade at its edges) with three small sketch tiles, each a drawn diagram of one Progresso behaviour with a caption. Its own selection frame cycles between them every 3.2s while nobody points, and each sketch plays its behaviour as it is selected (a figure types in and "Saved" appears; a row swipes away and Undo shows; a faint last-time figure is tapped in). Under Reduce Motion the sketches stay still.

### Navigation (Menu Pill)
A pill floating at bottom centre (48px, Float fill with a Float Line ring and the float shadow), "Menu" with a round Ink plus that turns 45deg to a close. It opens a panel above it (26px corners) of large links (1.375rem at 760, 52px rows, an arrow that turns blue and slides on hover) and a foot with the Email and Resume pills. Escape, a click outside or a link closes it; the panel is inert while closed.

### Contact
The last chapter (`src/components/ContactBlock.astro`, on every page): the title "Contact", the page's line where it has one (the case study's walkthrough offer), then a glass card (30px corners, a backdrop blur) over his sunset again, its clouds moving as they do there (his ask; only while it's in view, never under Reduce Motion), the photo the page opened with rising out of the night under it (masked in from 42% down, shaded deepest at its foot, drifting a little as it passes): on one side his picture in a ring, his name and city, and his email large (clamp(1.25rem, 3vw, 2.25rem) at 760, a Selection Blue envelope, underlined on hover) with a round glass copy button (its glyph alone, no word: his call) that shows a check for 2.2s and announces it; on the other, the opening page's links as four glass tiles, LinkedIn, GitHub, Linktree and Resume, each its mark, name and handle (Resume: "One page"), no arrows (his call), in one row when there's room; pointed at, a tile lifts 3px and its mark takes its maker's colour. Resume opens the resume's sheet (it lives here, so every page has it; without script it downloads the PDF). The card runs the page's width; from 860px two even halves side by side, centred, stacked under it with the tiles two by two. The footer line sits over the sunset's foot; the page ends there, clear of a phone's menu bar. No closing word.

### Experience Carousel
His jobs (`src/components/JobCarousel.astro`, `src/scripts/carousel.ts`), in a full-width chapter: one card in front, ringed in Selection Blue (it's the one selected), the ones either side behind it, turned 16Â° away, scaled to 82% and at half strength, going round (after the last comes the first). Each card is a floating object (26px): the job's picture (`src/components/JobArt.astro`), Harbir's photo where he's sent one (INETCOM's store front, RahimStudios' mark, the Shoppers Drug Mart store), shown whole and sharp, scaled about its focus to its best part over a blurred, darkened copy of itself (or a mark's own plain ground), drifting in a touch while it's in front, else a drawing of the work in Moon and Blueprint Ink, a small mark of it in a raised 52px tile over the drawing's foot, the place, the role, the dates and place with their icons, and one line on it. They go round by themselves every 6s (DWELL), the dot in front (a Selection Blue pill, 24px targets) filling as the next comes; they rest while a mouse is over a card or the dots, while they're tabbed through, while a sheet is open or they're off screen, carrying on from where they were (never by themselves under Reduce Motion); there's no pause button (his call). Dots, the arrow keys and a swipe (the row follows the finger, then a throw or a long drag brings the next round) bring another to the front any time and start its 6s afresh; no arrows. Choosing a card (a click or tap on it, or from the keyboard its unseen open button, the card ringed in Selection Blue while it's focused; no arrow, his call; a card behind comes round first) opens its **sheet** (`src/components/JobSheet.astro`, a native modal dialog): nearly the whole screen (inset clamp(10px, 2.4vw, 32px), up to 1240px wide), the screen behind dimmed and softened, ringed in Selection Blue, growing out of the card (0.56s, easing out; its words come in once it's nearly grown) and shrinking back into it as it closes (its round close button, Escape, or a click outside it); the page behind holds still. The job's drawing across its top, its mark, name (clamp(2.25rem, 5vw, 3.75rem) at 840), role, dates and place, and its line; then, under a hairline, **Responsibilities** (two columns from 900px), and under another, **Skills** (the skills of that job, as chips: facts, never buttons; his call: just "Skills"); then **Transferable skills** in a panel of their own so they never read as more of the list (his call): 24px corners, a faint lift off the sheet lit from its top corner in Moonlight, a ring and a lit top edge, holding a card for each, sunk into it (18px, darker, ringed): its glyph in a 40px rounded tile (Ink), its name (740) beside it and its line under both on how it helps him bring someone's vision to life through tech; two across from 640px. A part he hasn't sent is a To fill in spot (RahimStudios' dates and place, on its card and sheet). The cards glide round together (0.7s, easing out); the drawing in front moves gently while it's on screen. On phones the card is 86% of the screen, its neighbours peeking in from the edges. Under Reduce Motion the cards change places at once and the drawings rest.

### Opening Sunset
The opening screen's background (`.hero__bg`): his sunset over the mountains, covering the stage at its focus (58% across, 63% on narrow screens, so the sun stays in view beside him). Its clouds move (`src/scripts/clouds.ts`, one WebGL canvas over the picture, no more pixels than the picture has): where its flow map says there's cloud (`hero-mountains-flow.png`, made from the picture's brightness: the sky but the sun, and the pale fog in the valleys but the ridges and the rocks in front), the picture slides along a slowly turning current, two copies half a cycle apart crossfading (a flow map), each patch on its own beat; the fog rolls right at about 7px a second, billowing, with light shifting through it, the sky's streaks drift right at half that. The mountains, the sun and the rocks never move. About 30 frames a second while it can be seen; it stops once you've scrolled past, and under Reduce Motion (or without WebGL) the picture stays as it is.

### Hero Links
The opening screen's bottom left (`src/components/HeroLinks.astro`, under "Developer. Creator. Designer." from its left edge on a wide screen, along the foot on a narrow one, the words above it moved up to make room): **LinkedIn**, **GitHub**, **Linktree** and **Resume** in a row (two by two on a phone, under 480px, no dots, the words above moved up two lines' worth), standing still and all in view, on the picture itself (no band, border or shade), each its mark and its name (620, 0.9375rem, Ink; never the address), a small dot between them, 44px tall. LinkedIn, GitHub and Linktree are links to his profiles (a new tab), with a small arrow that nudges up and right on hover, the name underlined; their marks are the brands' own (Simple Icons), in Ink. **Resume isn't a link:** it opens the resume's sheet. They arrive a second after the page, rising 14px, and go with the words under his name as you scroll, sinking 16px. Without script, the three links alone.

### Resume Sheet
`src/components/ResumeSheet.astro`: the same sheet as a job's (`src/components/Sheet.astro`, `src/scripts/sheet.ts`), up to 940px wide, growing out of the Resume on the opening page and shrinking back into it. "Resume" (820, clamp(1.75rem, 3vw, 2.5rem)) and **Download PDF** (the one action, a primary pill) across its top, then his resume's page on paper (white, 6px corners, a long low shadow, up to 860px): a picture of the PDF's page, since a phone can't show a PDF inside a page (`tools/resume-page.py` makes it from `public/Harbir-Bains-Resume.pdf`; run it whenever the PDF changes). The picture is fetched once a Resume is pointed at, focused or touched, fading in on the paper; if it can't be, the paper says so and points to the PDF.

### Projects Grid
Projects (`src/components/ProjectGrid.astro`): under the title "Projects" (no giant word, no change of colours), a grid of every project: Progresso, SDM World Cup, StockFlow, RahimStudios. A tile is dark glass (22px corners, a faint white top edge and ring, a backdrop blur, a long low shadow): the project's picture in a rounded window (16:11; `src/components/ProjectArt.astro`, his call: three of its own screens (`cover` in site.ts), the first in front and the next two turned away either side, dimmed, as phones (Progresso, SDM) or windows (StockFlow, RahimStudios) by its `shape`, lit from behind in its own colour, `accent`: amber, gold, red, bronze; without a `cover`, a drawing of it), its name (760) and kind (Ink 3) under it. Pointed at, it lifts 4px; the whole tile opens the project's **sheet** (`src/components/ProjectSheet.astro`, the jobs' kind of sheet), growing out of the tile and shrinking back into it: its picture across the top (the same three screens; a `cover.*` in its folder replaces them, on the tile too), its name, role and kind, when and where it stands; then four **tabs** under a glass pill bar whose Selection Blue highlight slides like the top nav's (`scripts/pill.ts`; the arrow keys, Home and End move along it; on phones the bar runs across the sheet, its tabs sharing it): **Overview**, what's seen first every time it opens (his call: its objective, then why he built it, one panel above the other, each lit faintly from its top corner with its glyph in a rounded tile beside its name: a target, a heart; each opens on a statement set large, clamp(1.1875rem, 1.7vw, 1.5rem), and why he built it leads with the reason he picked, its name in Ink, then lists his other reasons under it on hairlines, two across, an odd one out running across both), **Gallery** (`src/components/ProjectGallery.astro`: every picture in `src/assets/projects/<id>/`, each with the title and line its project gives it (`pictures` in site.ts; else captioned from its file name). The ones it features lead (his call: the best of them the main part of the display): phones on a stage, drawn as phones (a dark body, light on its rim, the screen set in), the one in front sharp and two swung out behind it, dimmed and turned 7°, over Progresso's amber glow, beside a list of their titles and lines; choosing a title or a phone behind swings that one round to the front (0.85s, easing out), and they go round by themselves every 6s, the chosen title's amber bar filling, until the first real click (resting while pointed at, focused, viewed or out of view; never under Reduce Motion); the stage leans toward the pointer, a sheen sweeps the phone in front when it's pointed at, and as the tab shows they come up together and fan out. The rest are tiles under More screens, in one row on a wide screen (up to eight), their titles under them and their line rising over them when pointed at, easing in one after another as they show. A website's pictures (wide) are all shown alike, none featured (his call): each in a browser window (a dark bar with its three dots and the site's address in a pill), two across from 700px, leaning toward the pointer in 3D (`data-tilt`) with a sheen sweeping its screen, its title (720) and line always under it. A project of many windows (`display: 'stage'`, StockFlow's eleven) shows them on a **stage** instead: the one in front at up to 58% of the width, the ones before and after it turned away either side in 3D, its title and line centred under it, and a **dock** of every screen in small below (one row on a wide screen, four across on phones), the chosen one ringed in Selection Blue; the dock, a window behind, the arrow keys or a swipe brings one to the front, and the one in front opens the viewer. The last picture stands beside the first, so it's one with something at its edges. The phone in front or a tile opens the **viewer** over the sheet: the picture whole, its count (3 / 12), title and line, glass arrows at its sides (under it on phones), the arrow keys or a swipe to step, Escape, its close button or a click round it back with the sheet still open; with no pictures, the grid's shape in empty dashed frames), **Features** (his key features as cards, two across: each lit faintly from its top corner, its glyph in an amber-tinted tile beside its name and again large and faint in its corner, its points each with a short amber stroke; then More in Progresso as chips), and **Build** (Built with, a row a group on hairlines, its name beside its chips; then, where a project has them, Process, its steps in order along a line with a light at each and their number, four across from 1000px, and Challenges, two columns; then What I learned, each a title over its line, two across; his call: no What I built). Where a project has them, Overview also holds **Problem & solution** between its objective and why he built it (the problem's points with dashes, the solution's each with a check, side by side from 760px), the header its facts as chips beside its status (who used it, its tests), and Features **What's next** as chips; an odd card or lesson at the end runs across both columns. Its tab's words ease in (0.36s) as it's chosen, and the sheet scrolls the tab bar up to its top (his call), 18px below its edge, or just under the close button where the bar is as wide as the sheet (phones); a short tab is given the room to get there. A project with something coming says so on its tile (`badge`), a small dark pill with an amber dot in its picture's bottom corner: "In development" (Progresso, StockFlow, with "In active development" beside its dates in its sheet) or "Redesign coming soon" (RahimStudios; "Redesign soon" where the tile is small). Progresso's tile carries its logo, as its app icon, in its picture's top left corner (his ask). The old material (Progresso's decisions, board and stack, the other projects' lines) was taken out at his call (2026-12-20) so the design comes first; every part is a To fill in spot until he sends it. Without script the tabs all show, one after another, each under its name; under Reduce Motion nothing slides. Two across, four from 820px. Under Reduce Motion the sheet simply shows and goes. Without script, the sheets sit open under the grid.

### Phones: The Middle Rule
On a phone (up to 639px) everything stands in the middle (his ask, 2026-12-21): titles, words, rows of facts, chips, card names and glyphs, on the page and in every sheet; him and his name and links on the opening too. `body` centres and balances the words (global.css) and each component centres its own rows, in a block at the end of its styles; a new component does the same. A list has no dashes at its side: a short one stands between one point and the next. Icons beside a title stand over it. Progresso's logo stays in its tile's corner. Wider than that, words stay on the left.

### Beyond Code Cards
Beyond Code (`src/components/PursuitCards.astro`, after a reference he sent): under the title "Beyond Code" (one line at every width, no index beside it), three cards in his order (Personal training, Guitar and Tutor; Car detailing, Swim instructor, Lifeguard and Athlete taken out, his calls; 22px corners), sized so a link to Beyond Code shows them all under the title at once: wide (760px and up), side by side and as tall as each other, Personal training and Guitar at their photos' 3:4 so all of him shows, Tutor in what's left, about square or wider, never taller than the screen leaves; on a phone two across, Personal training two rows tall beside Guitar over Tutor, both square. A card is its picture: his own video or photo where he's sent one (Personal training whole; Guitar framed from his eyes down through the guitar; Tutor a designed picture he sent, with the word on it, never cut: `src/components/Graphic.astro` always shows the width its words need, over a blurred copy of itself that darkens to its foot, the picture melting into it, and whole where the place is wide), a little muted; otherwise its glyph drawn large in faint Blueprint Ink over a soft glow and grain. Over a shade at its foot: its name (760); no glyph tile, no line under it and no arrow (his calls), its line in its sheet. The whole card opens the hustle's **sheet** (`src/components/HustleSheet.astro`, the projects' kind: his photo or video down its left, the full height of the sheet, all of it in view, his ask; beside it, in the middle of the height, its name and line, no glyph (his call), then What I do and What I've learned, and its links, each a To fill in spot until he sends it. The sheet is as wide as the photo at that height and 540px of words, the photo at most 60% of it. A wide one can't stand there whole, so it shows its best part (`tall` in site.ts): Tutor its words in a square. On a narrow screen the photo comes first, whole), growing out of the card and back into it; there are no sections under the cards. Pointed at, the card lifts 4px, the photo eases in 5% (the glyph turns a little), and the moving selection comes round it. Under Reduce Motion nothing eases. No blue scribble under the title (blue only selects) and no label over it.

**Personal training's sheet** (his asks, 2026-12-20) stands his photo whole down the left, the full height of the sheet and staying put (never cropped: past 48% of the width it stands whole over a blurred copy of itself; on a narrow screen it comes first, still whole). Once the tabs are being looked through (one chosen, or the words scrolled past 48px) the photo **tucks away**: it slides out past the sheet's left edge (0.62s, easing out) as the words glide over and take the whole sheet; scrolled back up to the top, it returns. The project sheets' tabs (`src/components/SheetTabs.astro`, shared): **My credentials** (a statement; his own film, `Film.astro`: in a phone-shaped frame, silent, playing by itself in view with nothing to pause, play or unmute, his call, beside its four stages, Thin, Heavier, Leaner, Now, down a rail that fills in Selection Blue as it plays, a stage taking the film to its start; and his other photos and clips, `Reel.astro`, kept low: 3:4 tiles, four by two beside the film where there's room (780px of words), else one row that slides sideways past the sheet's edge, the clips silent loops; nothing here opens or can be pressed, his calls) and **How I train my clients** (a statement beside three figures set large, 10+, 2–3 and 75%; how he goes about it in three columns; then who he trains in a panel lit from its corner, and Progresso beside it in its amber, with its logo). Each tab is kept to about one screen. The **viewer** (`Viewer.astro`, `src/scripts/viewer.ts`) is the project galleries' own.

**Guitar's sheet** (his ask, 2026-12-20: "an aesthetic display of everything"; `src/components/GuitarScene.astro`) is one scene (up to 1360px), lit by his own photo, a blurred copy of it filling the sheet and darkening towards the words. Down the left his photo whole, as a print (3:4, 20px corners, a hairline and a deep shadow, leaning towards the pointer), staying put if the sheet scrolls. Beside it: Guitar with **15** years set as large in amber; a line on what he loves; what he plays, an amber dot between each; the **stage**; and his TikTok, Instagram and YouTube, a third each. The stage has his five videos as phones in 3D, the one in front playing with an amber glow, two turned 26° either side and two further back, each dimmer; one behind comes round when pressed, as do the arrow keys, a swipe and the bars (filling in amber as it plays), and when one ends the next plays. Silent until the sound's turned on (its button, a round one with only its glyph, his call, or a press on the one in front), which then stays on. Six guitar strings, thicker to the lowest, run across the stage behind the phone in front: strummed as a new one comes round, plucked as the pointer crosses them, dying away in a second or so. With 610px of words the bars and the sound button stand either side of the phone. Under Reduce Motion nothing plays by itself and the strings are still.

**The Tucking Photo Rule** (his, 2026-12-20): in any Beyond Code sheet with tabs, the picture from its card goes away as soon as the tabs are being looked through, and comes back at the top.

**Tutor's sheet** (his ask, 2026-12-20: Personal training's style; `TutoringTabs.astro`, the two sharing `src/styles/sheet-text.css`) has two tabs: **What I teach** (a statement; Math, MCAT and NDHCE where Personal training has its figures; who he teaches and the math as chips in lit panels) and **How I teach** (a statement, then three points). It says less, so once its picture has tucked away and it has the whole sheet its statements are set large (up to 2.75rem and 3.375rem) and each subject and point is a lit card of its own, the subjects up to 4.25rem. A sheet's tabs scroll up to its top only where it has something to scroll.

### Fitting Every Screen
Checked at 320 Ã— 568, 360 Ã— 640, 390 Ã— 844, 430 Ã— 932, 844 Ã— 390 (a phone on its side), 768 Ã— 1024, 1024 Ã— 768, 1280 Ã— 720, 1440 Ã— 900 and 1920 Ã— 1080: nothing runs off the side, every control is at least 24px, the email stays whole. A phone on its side (landscape, 520px tall or less) is laid out as a wide screen: the opening page he on the right and his name on the left, only as tall as the screen; the About photo never taller than the screen. Beyond Code's cards go one across on a phone, two from 440px, three from 720px. The narrowest phones (under 360px) get a tighter menu bar, and under 380px the contact values a size down. The case study's title is as large as fits a phone, and its header's pills wrap.

### Night Sky
The background of the whole site (`src/components/NightSky.astro`, fixed behind everything); the opening sunset covers it until it fades. Deep blue overhead (Blueprint Ink at 9%, gone by 82% of the screen), a pool of moonlight from above and a low pool of Blueprint Ink, both drifting slowly (26s and 34s), and specks of light in Moon floating everywhere (`src/scripts/sky.ts`, one canvas: about one per 9,500 pxÂ² of screen, 28 to 170), each on its own slow, wandering heading, wrapping round the edges, twinkling, a little brighter higher up; nearer specks are larger and quicker and move further with the page as it scrolls. It rests under the sunset and while the tab is hidden; under Reduce Motion it's drawn once, still.

### A Shared Link
What shows when his address is sent to someone (his call, 2026-12-21: simple, not wordy): his opening screen with no words on it (`public/share.jpg`, 1200 by 630, taken from the live hero without its name, links and menu) and under it only "Harbir Bains". Apps that show a second line get "Developer. Creator. Designer." Give a changed picture a new file name: apps keep the old one by its address.

### His Desk
The close of About (`src/components/Setup.astro`, his asks, 2026-12-20: his three photos moved from the opening screen, no words with them, onto his own photo of his setup), the full width of the page: his desk at night, its room's dark coming in over the page above it and the photo melting into the night at top and foot. It's his real setup and has to read as one, so the photo is left as he took it, nothing lit or animated over it; no words on it (his call, 2026-12-21). Only what's on its screens is changed: the TV has his projects from the start (its own wallpaper painted out of the photo, so it never shows, his call), and a second after it comes into view the three monitors change, one after another, from his own wallpapers to Progresso and his photos (his degree, his guitar; nothing from the gym, his call), each turned to sit in its real screen, his chair and the case beside the middle one still standing in front. Pointed at, tapped or focused, a monitor is ringed in Selection Blue and its photo opens out of it, whole (3:4, 71% of the scene tall, 0.55s, easing out, uncropping as it grows), its foot over the monitor's middle so the others stay in reach, the room behind stepping back 42%; it shuts back into its screen on leaving, another tap, a tap anywhere else, Escape or scrolling away. The whole room eases back from 114% as it arrives. The **TV** over them has his projects (`src/components/SetupTv.astro`, his ask: a carousel; Progresso isn't one of them, having a monitor, his call): each fills it, its own screens to the right (the tiles' picture, melting into the ground on its left), its name (830) and kind to the left, slides passing at 0.85s, cut by the TV's own outline; and four short bars, the one on filling as its 5.2s pass. They go round by themselves whenever they're in view, with nothing on them to press (his call: automatic, no arrows, no way into a project). Under Reduce Motion a photo simply shows, and the projects fade from one to the next. The photo's own pixels (1983 by 793) are its measure: 1,560 of them across a wide screen, 1,100 on a tablet, all of them on a phone.

**No 3D here (2026-12-21).** Every screen's picture is turned to fit beforehand (`tools/desk.py`) and laid on the photo as an ordinary image. Laid there by the browser (a `matrix3d` inside a scaled scene), a real iPhone drew the whole desk blank, while every engine on this PC drew it. Something that has to be seen isn't built on CSS 3D.

**On a phone** (up to 639px) that doesn't fit, so four pictures stand together on one screen (his asks, 2026-12-21): Progresso (`progresso-poster.jpg`: its logo and name over three of its screens, none of them a workout) tall beside the degree and the guitar, and under them his photo of the desk, whole and just as he sent it (`harbir-setup-original.jpg`: nothing put on its screens, his call). 10px apart with 20px corners, together never taller than the screen leaves over the menu, his lamp's purple glowing faintly behind; they rise in one after another, and nothing opens. Wider, the photo is lifted a touch so the room reads (brightness 1.18).

### Fade Under the Bar
With the bar at the top (from 1100px), the page fades out as it slides up through the bar: gone above its upper third, all there from two thirds down (a mask on `main`, kept in place by PillNav), so nothing shows round or over the bar and the sky stays behind it; scrolling back brings it back. Pinned titles are held just under the bar (96px), clear of it. On the home page it starts once the opening stage lets go.

### About Photo
His photo under About's title (the chapter's `side` slot, `.about-me` in `src/pages/index.astro`): a tile-radius (22px) frame with the portrait's hairline ring and deep soft shadow, no caption, named "Harbir" for the moving selection. 4:5 on phones (his whole height kept in it), the full 2:3 beside the words from 980px, never taller than the screen leaves room for under the sticky title. It rises in with the reveal while the photo settles from 120% to 110% in its frame, then drifts Â±4% inside it as the chapter passes. Under Reduce Motion it rests at 100%.

### Toolkit
Under the Projects grid (`src/components/Toolkit.astro`, `src/scripts/toolkit.ts`, after a reference he sent): "The tools I use to *build, design* and ship." (800, up to 2.75rem; those two words in Selection Blue and leaning, the statement-line use of blue) and a line under it; beside it a hub of his seven groups of tools (Languages, Web, Mobile, Data, Cloud, Systems, How I work), dark glass tiles (22px corners) standing on a faint ring round a glowing glass block (two slabs seen from above at an angle, built of layers 2px apart, edges lit in Selection Blue, the chosen group's glyph on top); then a glass panel of the chosen group's tools, each with its maker's mark (Devicon, MIT: `public/tools/`, the dark ones in their makers' light forms) or, for a skill without one, a glyph in a soft round tile. The tiles are the one way to choose (a bar of the same choices under them went as redundant, his call). The chosen group is ringed and lit in Selection Blue (it's the one chosen). Choosing one turns the block a quarter turn the way the choice moved round the ring (0.76s on a spring), its glyph rising on top as the old one goes, glides the light on the ring round to its tile the shorter way (0.82s), and brings its tools in 28ms apart. The block floats gently (6s) only while it's on screen. Side by side from 1180px (the words, the hub, the panel), the panel keeping its tallest group's height so it doesn't change size; stacked below that, the hub using the page's side margins on a phone. Under Reduce Motion it all changes at once and holds still. Without script, every group is listed with its tools.

### Motion
Two easings: ease-out `cubic-bezier(0.16, 1, 0.3, 1)` for glides and reveals, spring `cubic-bezier(0.34, 1.4, 0.64, 1)` for small overshoots (pill lift, arrows, handles, the sticker, the menu plus). One reveal for section titles and key blocks: content is visible by default, and only with script and no Reduce Motion does it start 28px low and transparent and rise in over 0.9s as it enters view. Under Reduce Motion smooth scrolling is off and every transition and animation is cut to nothing.

### Browser Surfaces
The page sets `color-scheme: dark`. Text selection is Deep Selection Fill under white; the caret and native control accents are Selection Blue; the scrollbar is #48484f on the canvas. Keyboard focus is a selection: a 1.5px Selection Blue outline 4px out with 4px corners. The skip link is a yellow pill that drops in from above on focus.

## Do's and Don'ts

### Do:
- **Do** give anything worth inspecting a `data-layer` name so the moving selection can frame and label it.
- **Do** keep Selection Blue for lines, text and focus, and Deep Selection Fill only under white text.
- **Do** raise surfaces by tile steps (canvas, tile, tile-2, tile-3) before reaching for a shadow.
- **Do** set display type in Mona Sans at 820-880 with -0.035em to -0.045em tracking and leading under 1.
- **Do** keep content visible without script and still under Reduce Motion; motion only adds.
- **Do** use one yellow pill per action group, paired with a light or ghost pill.

### Don't:
- **Don't** build a dark hero over a grid of tech-badge cards.
- **Don't** make a chip clickable; actions are pills.
- **Don't** put white text on Selection Blue (#6a88ff); use the fill.
- **Don't** use #12110f anywhere but Progresso's own card and phone.
- **Don't** set labels in uppercase or add small labels above headings.
- **Don't** use hard offset shadows or rounded selection frames.

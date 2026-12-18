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
- **Highlighter Yellow** (yellow): the primary action pill (Email me), the skip link, the closing word on hover, and small marks of a result (a bracket's champion, a stock badge, a diagram's "Undo"). Text on it is always Ink on Yellow (on-yellow).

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
- **Hero Name** (860, min(15vw, 9.5svh), from 980px min(10.4vw, 15svh), -0.045em, 0.84): his full name on one line. The opening screen is a full-screen hero after a reference he sent: the sunset (its clouds moving), he on the right (from just under the bar to the foot of the screen, the sun behind him; on a narrow screen its top right), and on the left (the foot on a narrow screen) his name, scaled to the column (up to 46vw), over "Developer. Creator. Entrepreneur." (620, clamp(1.25rem, 2.1vw, 1.75rem)), a soft shade on that side of the picture; the bar on top, clear while the sunset shows (no glass, blur, edge or shadow: its links stand on the picture itself, and the section you're in is an amber pill with dark words on it), its glass and Selection Blue coming back as the sunset fades (under Reduce Transparency it stays a solid bar). In its bottom left, his links (below): LinkedIn, GitHub and the resume; Email is in Contact. The name blurs in a letter at a time as the page arrives. As you scroll, the words under it fade, he fades and drifts right, and the name glides into its place in the middle, where its static frame draws round it and his statement arrives under it a line at a time (four large lines in Ink: "Computer Science graduate.", "An entrepreneurial mindset.", "A passion for design.", "A drive to turn ideas into *something real.*", its close in Selection Blue, the statement line; 720, clamp(1.25rem, 6vw, 1.75rem) centred on phones, 700 at clamp(1.25rem, min(2.5vw, 4svh), 2.5rem) from 980px, from the name's left edge, sized so the longest line fits under the name), then the prints.
- **Display XL** (860, clamp(4.25rem, 12.4vw, 12.5rem), 0.84): the largest page titles.
- **Display L** (840, clamp(3rem, 8.2vw, 7.25rem), 0.88): a lead section's title (Progresso).
- **Display M** (820, clamp(2.25rem, 5vw, 4.25rem), 0.92): section titles.
- **Lede** (560, clamp(1.375rem, 2.2vw, 1.875rem), 1.22): the one-line introductions under a title, 30-34ch.
- **Body** (400, 1.0625rem, 1.55): reading text, 52-56ch.
- **Label** (560, 0.8125rem, 1.3, +0.005em, Ink 3): definition terms, footnotes, the footer. Sentence case, never uppercase.
- **Tag** (600, 0.75rem, 1.1): layer tags and size readouts on frames; size readouts in tabular figures at 0.6875rem.

Headings h1-h3 default to 800, -0.035em, 0.95 and `text-wrap: balance`; paragraphs use `text-wrap: pretty`. The closing word goes to 880 at -0.05em.

### Named Rules
**The Tight Display Rule.** Display type is always tracked between -0.035em and -0.045em with leading under 1. Loosening it breaks the poster scale the canvas depends on.

**The No Caps Rule.** No uppercase labels anywhere. Labels are small, grey and in sentence case.

## Layout

Content sits in one wrap: up to 1440px wide, centred, with a fluid gutter (clamp(20px, 4vw, 56px)). Sections are separated by large top padding (clamp(96px, 11vw, 168px)) and open with a head row that puts the title on the left and an optional link on the right, wrapping on small screens, with clamp(40px, 5vw, 72px) below it.

The hero is one column on phones and splits at 980px: the framed name and the lede on the left, the decision board on the right. The tilted sticker card sits over the name's last letters on wide screens and drops to the frame's lower corner below 980px. Long content pages (the case study) use a split layout from 980px: a 4fr title column, sticky 40px from the top, beside 8fr of content (gaps 28px by 64px). Grids of tiles go from one column to two at 720px and to a weighted 2fr 1fr 1fr 1fr row at 1100px (contact); project tiles split 7fr 5fr from 900px. Grid gaps are 14px for tiles and 24px for larger blocks.

The page ends on the closing word: "Let's talk" sized from its container's width (100cqi / 4.16) and cropped at 62% of its own height, so it runs off the foot of the page.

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
A design-tool frame drawn around content that is always "selected": a 1px Selection Blue box set out by a fluid pad (clamp(8px, 1vw, 14px)), four square handles, an optional layer tag above its top-left corner, and an optional live size readout centred under it that reports the framed element's real pixel size as the window changes. Used for the hero name and page titles.

### Moving Selection (signature)
One frame per page that follows the visitor. Any element with `data-layer` is a target; the tag shows its layer name, and `data-pad` overrides the gap (0 for list rows that already have their own padding; 12px by default). It follows hover with a mouse, keyboard focus (and stays while focus is inside), and on touch screens the target crossing the middle of the viewport as they scroll. It glides between targets (transform, width and height over 0.38s ease-out), appears in place with a fade rather than flying in, handles settle on the spring, and the selected element gets `is-selected` (its secondary text brightens to Ink). It is decoration, `aria-hidden`, and nothing depends on it.

### Decision Board (signature)
Progresso's board (in its sheet on the Projects ring): a dot grid (1.1px dots on a 22px pitch, masked to fade at its edges) with three small sketch tiles, each a drawn diagram of one Progresso behaviour with a caption. Its own selection frame cycles between them every 3.2s while nobody points, and each sketch plays its behaviour as it is selected (a figure types in and "Saved" appears; a row swipes away and Undo shows; a faint last-time figure is tapped in). Under Reduce Motion the sketches stay still.

### Navigation (Menu Pill)
A pill floating at bottom centre (48px, Float fill with a Float Line ring and the float shadow), "Menu" with a round Ink plus that turns 45deg to a close. It opens a panel above it (26px corners) of large links (1.375rem at 760, 52px rows, an arrow that turns blue and slides on hover) and a foot with the Email and Resume pills. Escape, a click outside or a link closes it; the panel is inert while closed.

### Contact Tiles
A row of tiles, each a grey label over a large value (clamp(1.125rem, 1.6vw, 1.375rem) at 680): the email address with a small ghost Copy pill in its corner that turns to "Copied" with a check for 2.2s and announces it politely; LinkedIn, GitHub and the resume with a Selection Blue arrow that nudges up and right on hover.

### Experience Carousel
His jobs (`src/components/JobCarousel.astro`, `src/scripts/carousel.ts`), in a full-width chapter: one card in front, ringed in Selection Blue (it's the one selected), the ones either side behind it, turned 16° away, scaled to 82% and at half strength, going round (after the last comes the first). Each card is a floating object (26px): the job's picture (`src/components/JobArt.astro`), Harbir's photo where he's sent one (INETCOM's store front, RahimStudios' mark, the Shoppers Drug Mart store), shown whole and sharp, scaled about its focus to its best part over a blurred, darkened copy of itself (or a mark's own plain ground), drifting in a touch while it's in front, else a drawing of the work in Moon and Blueprint Ink, a small mark of it in a raised 52px tile over the drawing's foot, the place, the role, the dates and place with their icons, and one line on it. They go round by themselves every 6s (DWELL), the dot in front (a Selection Blue pill, 24px targets) filling as the next comes; they rest while a mouse is over a card or the dots, while they're tabbed through, while a sheet is open or they're off screen, carrying on from where they were (never by themselves under Reduce Motion); there's no pause button (his call). Dots, the arrow keys and a swipe (the row follows the finger, then a throw or a long drag brings the next round) bring another to the front any time and start its 6s afresh; no arrows. Choosing a card (a click or tap on it, or the round arrow in its corner; a card behind comes round first) opens its **sheet** (`src/components/JobSheet.astro`, a native modal dialog): nearly the whole screen (inset clamp(10px, 2.4vw, 32px), up to 1240px wide), the screen behind dimmed and softened, ringed in Selection Blue, growing out of the card (0.56s, easing out; its words come in once it's nearly grown) and shrinking back into it as it closes (its round close button, Escape, or a click outside it); the page behind holds still. The job's drawing across its top, its mark, name (clamp(2.25rem, 5vw, 3.75rem) at 840), role, dates and place, and its line; then, under a hairline, **Responsibilities** on one side and **Skills I used and gained** (each skill with how it helped bring someone's vision to life through tech) on the other, a hairline between them from 900px, stacked below. A part he hasn't sent is a To fill in spot. The cards glide round together (0.7s, easing out); the drawing in front moves gently while it's on screen. On phones the card is 86% of the screen, its neighbours peeking in from the edges. Under Reduce Motion the cards change places at once and the drawings rest.

### Opening Sunset
The opening screen's background (`.hero__bg`): his sunset over the mountains, covering the stage at its focus (58% across, 63% on narrow screens, so the sun stays in view beside him). Its clouds move (`src/scripts/clouds.ts`, one WebGL canvas over the picture, no more pixels than the picture has): where its flow map says there's cloud (`hero-mountains-flow.png`, made from the picture's brightness: the sky but the sun, and the pale fog in the valleys but the ridges and the rocks in front), the picture slides along a slowly turning current, two copies half a cycle apart crossfading (a flow map), each patch on its own beat; the fog rolls right at about 7px a second, billowing, with light shifting through it, the sky's streaks drift right at half that. The mountains, the sun and the rocks never move. About 30 frames a second while it can be seen; it stops once you've scrolled past, and under Reduce Motion (or without WebGL) the picture stays as it is.

### Hero Links
The opening screen's bottom left (`src/components/HeroLinks.astro`, under "Developer. Creator. Entrepreneur." from its left edge on a wide screen, along the foot on a narrow one, the words above it moved up to make room): **LinkedIn**, **GitHub** and **Resume** in a row, standing still and all in view, on the picture itself (no band, border or shade), each its mark and its name (620, 0.9375rem, Ink; never the address), a small dot between them, 44px tall. LinkedIn and GitHub are links to his profiles (a new tab), with a small arrow that nudges up and right on hover, the name underlined; their marks are the brands' own (Simple Icons), in Ink. **Resume isn't a link:** it opens the resume's sheet. They arrive a second after the page, rising 14px, and go with the words under his name as you scroll, sinking 16px. Without script, LinkedIn and GitHub alone.

### Resume Sheet
`src/components/ResumeSheet.astro`: the same sheet as a job's (`src/components/Sheet.astro`, `src/scripts/sheet.ts`), up to 940px wide, growing out of the Resume on the opening page and shrinking back into it. "Resume" (820, clamp(1.75rem, 3vw, 2.5rem)) and **Download PDF** (the one action, a primary pill) across its top, then his resume's page on paper (white, 6px corners, a long low shadow, up to 860px): a picture of the PDF's page, since a phone can't show a PDF inside a page (`tools/resume-page.py` makes it from `public/Harbir-Bains-Resume.pdf`; run it whenever the PDF changes). The picture is fetched once a Resume is pointed at, focused or touched, fading in on the paper; if it can't be, the paper says so and points to the PDF.

### Projects Ring
Projects (`src/components/ProjectCarousel.astro`, `src/scripts/ring.ts`, after a "glassy carousel" he sent): under the title "Projects" (no giant word, no change of colours), first a grid of every project (below), and, a tap away, every project on a turning ring of glass cards: Progresso, SDM World Cup, StockFlow, RahimStudios. A card (clamp(258px, 24vw, 336px) wide, 1.42 tall, 26px corners) is dark glass (a faint white top edge and ring, a backdrop blur, a long low shadow): the project's picture across its top half fading into the glass (`src/components/ProjectArt.astro`: Progresso's mark on its own ground with its amber glow; SDM's bracket, drawing its winners' path and crowning its champion as it comes to the front; StockFlow's stock, ticking; a website as a browser window round its owner's mark), an **Expand** pill in its corner, its name (780) and place in the ring ("1/4", tabular, Ink 3), a line on it (3 lines at most, Ink 2), and its dates and his role with their icons. The one in front is ringed in Selection Blue; the rest stand round the ring (34° apart, turned away, set back, dimmed the further round they are): three are seen at a time, the one in front and one either side, the rest round the back. A glass bar under the ring: back, the one in front's name and kind (a chip), on. A drag or swipe turns it 1:1 with the finger (the ring caught where it is), then carries the throw on a spring and settles on the card nearest where it was heading; a trackpad's sideways swipe, the bar's arrows and the arrow keys turn it too; a card tapped comes round to the front, and the one in front (or its Expand) opens its **sheet** (`src/components/ProjectSheet.astro`, the jobs' kind of sheet: its picture across the top, name, role and kind, dates, then its lines and link, or for Progresso its line, the decision board, its eight decisions, its stack and the way to its case study). Under Reduce Motion the cards change places at once. Without script, the cards sit in a row with their sheets under them.

**All projects first** (`src/scripts/projectGrid.ts`): the chapter opens on a grid of every project, and the ring is a second way to look at them. A tile is the cards' glass (22px corners): the project's picture in a rounded window (16:11), its name (760) and kind (Ink 3) under it; pointed at, it lifts 4px; the whole tile opens the project's sheet, growing out of the tile and back into it. Two across, four from 820px. **View as carousel** (a glass pill under the grid, a carousel icon) turns the grid into the ring: each tile flies onto its card's place round the ring (0.62s, easing out, 25ms apart; the ones round the back aren't seen), the bar and **Back to all projects** (a glass pill under the bar) coming in once they've landed; focus goes to the ring, so the arrow keys turn it. Back to all projects (or Escape, a sheet closing first) flies the cards back into their tiles (35ms apart; the ones round the back rising in from the middle), focus on the tile of the project that was in front; the switch is announced. Under Reduce Motion it changes at once. Without script, the ring's cards sit in a row (no grid).

### Fitting Every Screen
Checked at 320 × 568, 360 × 640, 390 × 844, 430 × 932, 844 × 390 (a phone on its side), 768 × 1024, 1024 × 768, 1280 × 720, 1440 × 900 and 1920 × 1080: nothing runs off the side, every control is at least 24px, the email stays whole. A phone on its side (landscape, 520px tall or less) is laid out as a wide screen: the opening page he on the right and his name on the left, only as tall as the screen; scrolled, his name and statement in the middle without the prints; the About photo never taller than the screen; the Projects cards sized to its height so a card and the bar share it, the smallest cards (220px or less) showing their name, dates and role alone. Beyond Code's folders go two across on every phone (three from 720px), a narrow folder's words smaller, its line kept to two. The Projects cards are a quarter of the screen wide, never taller than the screen allows, up to 380px. The narrowest phones (under 360px) get a tighter menu bar, and under 380px the contact values a size down. The case study's title is as large as fits a phone, and its header's pills wrap.

### Night Sky
The background of the whole site (`src/components/NightSky.astro`, fixed behind everything); the opening sunset covers it until it fades. Deep blue overhead (Blueprint Ink at 9%, gone by 82% of the screen), a pool of moonlight from above and a low pool of Blueprint Ink, both drifting slowly (26s and 34s), and specks of light in Moon floating everywhere (`src/scripts/sky.ts`, one canvas: about one per 9,500 px² of screen, 28 to 170), each on its own slow, wandering heading, wrapping round the edges, twinkling, a little brighter higher up; nearer specks are larger and quicker and move further with the page as it scrolls. It rests under the sunset and while the tab is hidden; under Reduce Motion it's drawn once, still.

### Prints
His three photos on the opening stage (the gym, his degree, his guitar), a centred row of paper prints tilted -3°, 0° and 3°. They're not links. Pointed at (a fine pointer that can hover), a print straightens and grows 1.7× from its top edge, over the others, with a deeper shadow, for a better look; touch screens leave them as they are.

### Fade Under the Bar
With the bar at the top (from 1100px), the page fades out as it slides up through the bar: gone above its upper third, all there from two thirds down (a mask on `main`, kept in place by PillNav), so nothing shows round or over the bar and the sky stays behind it; scrolling back brings it back. Pinned titles are held just under the bar (96px), clear of it. On the home page it starts once the opening stage lets go.

### About Photo
His photo under About's title (the chapter's `side` slot, `.about-me` in `src/pages/index.astro`): a tile-radius (22px) frame with the portrait's hairline ring and deep soft shadow, no caption, named "Harbir" for the moving selection. 4:5 on phones (his whole height kept in it), the full 2:3 beside the words from 980px, never taller than the screen leaves room for under the sticky title. It rises in with the reveal while the photo settles from 120% to 110% in its frame, then drifts ±4% inside it as the chapter passes. Under Reduce Motion it rests at 100%.

### Personal Philosophy
About's close (`src/components/Philosophy.astro`, after a reference he sent), centred: "How I approach *opportunity.*" (820, clamp(2.5rem, 5.4vw, 4.75rem), its last word in Selection Blue and leaning: the statement-line use of blue), then one course of three stops: **Learn.** *A skill.*, **Create.** *Value.*, **Discover.** *Opportunity.* (verbs 820 up to 4.5rem; their words in Selection Blue, leaning; a short line each in Ink 2), across one straight line from 900px, each centred under its stop, and down the left below that. A stop is a 36px ring; reached, it's ringed and filled in Selection Blue with a soft glow that breathes. Then a short hairline, "Every skill creates another *possibility.*" (820, clamp(2rem, 4.2vw, 3.5rem)) and his own line on skills beyond a job title in Ink 2. No small label above it (the reference's "A personal philosophy" isn't used: no small labels above headings). The line shows faintly from the start; as you scroll through it, it draws in Selection Blue from the first stop to the last (scaled along its length, `src/scripts/journey.ts`), each stop and its words lighting as it's reached; once it's all drawn, a spark runs its length (2.6s, every 4.4s) while it's on screen. Under Reduce Motion it's all drawn and lit, and still.
### Closing Word
"Let's talk", the email link, set at container width, 880 weight, cropped at its foot. It rises from 40% below into place as it arrives (1.2s ease-out) and turns Highlighter Yellow on hover.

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

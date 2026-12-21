# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Astro (Harbir's choice, 2026-12-13), static output. Free hosting on Vercel or Netlify; the host and domain are not decided yet.

## Users

Recruiters, hiring managers and anyone else deciding whether to talk to Harbir about a job. They arrive from his resume, LinkedIn or a shared link, often on a phone, and they skim: the first 30 seconds decide whether they read on or reach out.

## Product Purpose

Harbir Bains's personal site, there to get him hired. He is open to any role, and most interested in work that designs features and user convenience: deciding how a product should behave so that it's easy for the person using it. Success is a visitor who stays, understands how he thinks, and contacts him or downloads his resume.

## Positioning

The one thing a visitor should remember: **he designs for the person using it.** The proof is Progresso. It's a full fitness app he designed and built himself, and every behaviour in it is a decision he made about convenience, written down and shipped. Many developers can list a tech stack. Few can show hundreds of small product decisions with the reasoning behind each one.

## Operating Context

- Visitors compare him against other candidates, usually with his resume open in another tab.
- The site works as a one-page story with depth for whoever wants it: the Progresso case study first, then his other projects, experience, education and contact.
- Recruiters may be non-technical. Engineers reading it want the technical substance (architecture, data integrity, security) close at hand.

## Capabilities and Constraints

- **Progresso is TestFlight-only.** There's no App Store link, and the site never says it's on the App Store.
- **Progresso's code repository is private and must stay so** (licensed exercise media under RepDB's licence). The site never links to it. A code walkthrough is offered on request instead.
- **No licensed third-party media from Progresso appears on the site:** RepDB, ExerciseDB or Vital Animations animations, Life Fitness machine photos and placards, gym-attachment shop photos. Harbir's own app icon and wordmark may be used.
- **No phone number anywhere on the site.** Contact is email, LinkedIn, GitHub, and a resume download without the phone number.
- **No user counts, ratings or adoption figures for Progresso.** None exist, and none may be invented.
- **No assets yet** (2026-12-13): no screenshots, screen recordings, photo of Harbir, or live links for StockFlow or SDM World Cup. The design leaves clearly marked places for them, and Harbir swaps the real ones in later.

## Brand Commitments

- His name as he writes it: **Harbir Bains**.
- Links: linkedin.com/in/harbirbains, github.com/theHarbirBains, linktr.ee/HarBunz, email theharbirbains@gmail.com.

## Evidence on Hand

**Resume** (Harbir Bains - Resume.pdf, supplied 2026-12-13):
- **Wilfrid Laurier University,** Waterloo, ON: BSc Honours Computer Science, August 2026. Coursework: Data Structures & Algorithms, Databases, Operating Systems, Machine Learning, Artificial Intelligence.
- **Systems Integration Specialist, INETCOM Inc.,** (his wording for the site, 2026-12-20; his resume says Engineer) Brampton, ON, August 2024 – May 2026. Configured and integrated interconnected systems (networking, TCP/IP, system configuration), did structured debugging and root-cause analysis, validated hardware, network and communication interfaces through functional and integration testing, and documented defects and resolutions.
- **Supervisor / Merchandiser / Fragrance Sales Associate, Shoppers Drug Mart,** part time, Brampton, ON, June 2021 – present. Leads daily operations and the customer-facing work.
- **Progresso,** Team Lead & Developer, August 2025 – present. An AI-assisted fitness, nutrition and social app.
- **StockFlow,** Full Stack Developer, August – October 2026. An inventory management platform: frontend, backend, database, authentication and core workflows, PostgreSQL for inventory, users, roles and operational data, and backend APIs.
- **SDM World Cup,** Full Stack Developer, June – July 2026. A tournament management web app used by 60+ users across three Shoppers Drug Mart stores. It automates participation, brackets and scoring, and its features came from user requirements and feedback.
- **Skills:** Python, Java, JavaScript, TypeScript, SQL, React, Next.js, Node.js, PostgreSQL, MySQL, REST APIs, AWS, Azure and GCP, networking (TCP/IP, LAN/WAN, VoIP), testing, Git, LLM integration, Claude Code.

**Progresso facts** (from its own documentation, CLAUDE.md and README, in the private repo):
- **Stack:** React Native + Expo + TypeScript (iPhone and Android); NestJS on Fastify; PostgreSQL on Supabase with row-level security on every user's data; Supabase Auth; RevenueCat; EAS builds; API on Render.
- **Scope:**
  - workout splits and guided live workouts, history, personal records and 1RMs
  - a muscle heat map built from logged sets
  - cardio, nutrition logging (barcode scan, food search, micronutrients against Health Canada's reference values)
  - Apple Health and Health Connect steps, home-screen widgets and a Live Activity
  - social: follows, feed, likes, comments, group live workouts, a friends leaderboard
  - achievements and lifetime ranks, a trainer workspace, local reminders, and server push for social activity
- **Convenience decisions** he made and shipped (all true, all citable):
  - Sets save as they're typed; there's no checkmark to tap.
  - A set is removed by swiping it away, with an Undo. Nothing asks first.
  - A new set starts empty, with last session's matching set shown faintly beside it. One tap copies it in.
  - A split day runs as a guided workout: one exercise open at a time, and the next one waits in Up Next.
  - A set's number opens a radial menu (warm-up, drop set, remove).
  - When the top set goes past the rep range, the next session says "Hit 13! Go up in weight today." It never says "bad" or "go lighter".
  - Exercise search runs on the phone and understands gym shorthand (db, rdl, ohp), plurals, synonyms and typos.
  - A barcode typed into food search is looked up as a scan would be.
  - A day with nothing logged is "missing", never "0 eaten".
  - Pages come in whole, never in pieces. The launch screen waits for the Feed's first page.
  - First-time tutorials are offered one tab at a time, never as one long tour.
  - Reduce Motion is respected everywhere.
- **Integrity:** personal records are kept correct by database triggers, whichever client wrote the set. Each user's data is isolated in the database, never only hidden in the UI. Rate limits stop anyone from finding out who's on Progresso by trying phone numbers.
- **Brand assets:** the app icon (a cream P on #12110F with an amber glow) and the Progresso wordmark, in the Progresso repo's apps/mobile/assets.

**Added 2026-12-13 (Harbir):**
- A photo of himself (supplied for the main page). The site uses a cut-out of it, `src/assets/harbir-cutout.png`, with its background removed. The original photo isn't shipped.
- New things to tell, with details still to come from him:
  - his time at RahimStudios, doing calls to boost sales and inquiries (a job); 2026-12-20: his role there is Business Development and Sales Representative, with his three lines on it ($80K+ closed, wedding and event clients won, the company's website designed and built) and three drawn from them at his ask; every job's sheet now lists the skills used on that job and his transferable skills (his ask)
  - personal training
  - his guitar page and its social accounts
  - other websites he has built
- Each job and each side hustle gets a section of its own: what he did and what he learned. All of it is filled in now (2026-12-21), so the marked "To fill in" spots are gone; the types (src/data/types.ts) ask for each part, and a new one waits for his words, never made-up text.
- Beyond Code (added 2026-12-17, his list, in his order): swim instructor, lifeguard, tutor, guitar, personal training, car detailing, basketball and running, each a section to fill in, then the websites he's built. He'll send the details later. Now three (2026-12-20, his calls: swim instructor, lifeguard and then Athlete removed; Athlete, its photos and its video are in git history at 1bc2ac5): Personal training, Guitar, Tutor.
- Projects (2026-12-17, his calls): the RahimStudios website added, its details and address still to come from him; then every project on one turning ring of glass cards after a reference he sent, "Projects" its only title (Progresso's giant word gone), Progresso's decisions, board and stack in its card's sheet. Then the ring replaced by a grid of every project, each tile opening its sheet (his call: no carousel). Then (2026-12-20, his call) every project's material taken out and its sheet designed first: tabs within each (Overview with its objective and why he built it, first as it opens; Gallery for twenty or so pictures, dropped into src/assets/projects/<id>/; Features; Build), each part to fill in from him. Progresso's then filled in (2026-12-20): Founder & developer (his word), his objective and reasons, his twelve screenshots (friends' photos blurred, his four best featured), his key features (rest timers and estimated 1 rep maxes told as the app really does them), what it's built with and what he learned. SDM World Cup links to sdmworldcup.ca/dashboard. Then SDM World Cup, StockFlow and the RahimStudios website filled in from his write-ups (2026-12-20): founder & full-stack developer on the first two (designer & developer on the website, a client's), dates from his resume, Base44 named as what built and hosts SDM World Cup and the website (his note: claim no custom backend there), StockFlow's store number left out; each one's What I learned written from his write-up for him to check; their pictures still to come (the RahimStudios website's four came the same day, shown in browser windows; SDM World Cup's eleven phone screens too, its bracket, dashboard, scoring and landing page fanned out first; then StockFlow's eleven, on a stage of windows with a dock; its sign-in screen cleaned of the manager's ID and password dots). Every project's tile and sheet show three of its own screens in place of the drawings (his ask, 2026-12-20). Progresso's logo is on its tile, and RahimStudios says a full redesign is coming soon. Progresso and StockFlow are marked as in active development (his ask, 2026-12-20).
- Beyond Code (2026-12-17, his calls, later): the index and the sections under the cards removed; the title on one line over the cards at full width; each card opens a sheet with more of it (what he does, what he's learned, links: to fill in).
- Personal training (2026-12-20, his asks): his photo whole down the left of its sheet, tucking away as the tabs are looked through. My credentials leads with his own transformation film (28s, its captions his own jokes, burned in; no sound in the file, and nothing to play or pause it with, his call), then his five physique photos (cropped to him, never altered) and three clips. Results was added and then removed at his ask. How I train my clients is his own notes put more formally: making it enjoyable (exercises and food they like, 2 to 3 days a week), short hard sessions, honesty (a diet holding about 75% of the time), 10+ clients (new, plateaued, serious weight loss), all reaching their goals, followed through Progresso. Its line and stage names were written for him to check.
- Guitar (2026-12-20, his notes): playing for 15 years; loves all sorts of music, adding his own things to any song and playing challenging solos; percussive guitar; live performances. Pages: TikTok @harbirshreds, Instagram @harbirshreds, YouTube @harbirbains. Five of his TikTok videos (their mark, with his handle, left in; black ends trimmed, sound levelled).
- Tutor (2026-12-20, his notes): high school to university students, mostly math, MCAT and NDHCE (National Dental Hygiene Certification Exam) prep, and teaching how to study, not always the material. The math topics listed are the books in the picture he sent; the points were written up for him to check.
- About (2026-12-20, his ask): the opening's second screen removed, its three photos on the monitors of his own desk at the foot of About, each opening whole when pointed at. It's his real setup and he doesn't want it taken for anything else: the photo stays as he took it. Then his projects on the TV over them, a carousel that goes round by itself with nothing to press (his ask); the car on its wallpaper is never shown. Every Beyond Code sheet has Personal training's photo layout (his ask). Later (2026-12-21, his asks): no line under it, and on a phone the three photos and the desk as four pictures of their own.
- Resume (2026-12-21): his new master resume, one page, its phone number taken out of the file (his rule) and its contact line centred again, each of its links live, harbirbains.ca among them. When he sends another: take the phone number out, put it at public/Harbir-Bains-Resume.pdf, then run tools/resume-page.py. It says Systems Integration Engineer and Team Lead & Developer on Progresso; the site says Specialist (his call) and Founder & developer (his word).
- His address (2026-12-20): harbirbains.ca.
- Contact (2026-12-17, his calls): "Let's talk" and the line about his next role removed; the page ends on the tiles and the footer.
- Then (his calls): the contact section a glass card over his sunset with his email and the opening page's links (Linktree added to both); Beyond Code's cards in his order (Personal training, Guitar, Tutor, Athlete for basketball and running, then the rest; Websites I've built removed), sized to fit one screen, his whole gym photo; no arrows on Beyond Code's or Experience's cards; the toolkit moved under Projects.
- Beyond Code (2026-12-17, his reference): the folders became photo cards in a bento, his gym and guitar photos on theirs, the rest their glyph until he sends photos; the index gained a glyph each.
- About (2026-12-17, his calls): the philosophy section removed; his toolkit moved from Experience to close About, after a reference he sent (a hub of his groups round a glowing block, a panel of logos; its bar of the same choices removed as redundant), its groups made from his existing lists with nothing added. The hero's "Entrepreneur" became "Designer". Education centred under the jobs.
- The animation style follows a reference video he sent (a scroll-driven portfolio). He chose to keep the site's own look and take only the video's motion.

**Absent:** recordings, testimonials, Progresso usage figures, and public links or repos for StockFlow and SDM World Cup (unconfirmed). None of these may be fabricated. Where the design needs them, the place is marked as a placeholder.

## Product Principles

1. Show the thinking, not only the stack: every project leads with the decision it made for its users.
2. Proof over claims: only facts from the resume and Progresso's own record, with real screens as soon as Harbir supplies them.
3. Respect the visitor's 30 seconds: who he is, what he's built and how to reach him, before any depth.
4. The site behaves the way he says he designs. It's fast and clear, it never makes anyone wait or hunt, and it respects their settings.

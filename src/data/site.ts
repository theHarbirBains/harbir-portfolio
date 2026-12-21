// Everything the site says lives here, so it can be changed in one place.
// Every fact comes from Harbir's resume or Progresso's own documentation (see PRODUCT.md).
import type { ImageMetadata } from 'astro';
import guitarPhoto from '../assets/harbir-guitar.jpg';
import runPhoto from '../assets/athlete/run-5k.webp';
import tutorPhoto from '../assets/tutor.jpg';
import swimPhoto from '../assets/harbir-swim.jpg';
import hoopsFreeThrow from '../assets/athlete/basketball/free-throw.webp';
import hoopsPost from '../assets/athlete/basketball/post.webp';
import hoopsEyesUp from '../assets/athlete/basketball/eyes-up.webp';
import hoopsDefence from '../assets/athlete/basketball/defence.webp';
import hoopsTeam from '../assets/athlete/basketball/team.webp';
import hoopsStance from '../assets/athlete/basketball/stance.webp';
import hoopsJumper from '../assets/athlete/basketball/jumper.webp';
import hoopsSpin from '../assets/athlete/basketball/spin.webp';
import hoopsHandshake from '../assets/athlete/basketball/handshake.webp';
import hoopsLobster from '../assets/athlete/basketball/lobster.webp';
import hoopsSquad from '../assets/athlete/basketball/squad.webp';
import gymPhoto from '../assets/harbir-gym.jpg';
import progressoMark from '../assets/progresso-p.png';
import physiqueArm from '../assets/training/arm.webp';
import physiqueBack from '../assets/training/back.webp';
import physiqueFront from '../assets/training/front.webp';
import physiqueHoodie from '../assets/training/hoodie.webp';
import physiqueLegs from '../assets/training/legs.webp';
import inetcomStore from '../assets/inetcom-store.jpg';
import rahimstudiosMark from '../assets/rahimstudios-mark.jpg';
import shoppersStore from '../assets/shoppers-store.jpg';

// How the hero shows Harbir: 'photo' is his photo with the room blurred behind him (portrait
// mode); 'cutout' is him cut out of the background, standing on the page. Change it here to compare.
export const hero = {
  photo: 'cutout' as 'photo' | 'cutout',
};

export const person = {
  name: 'Harbir Bains',
  role: 'Developer',
  place: 'Toronto, Ontario',
  email: 'theharbirbains@gmail.com',
  linkedin: 'https://www.linkedin.com/in/harbirbains/',
  github: 'https://github.com/theHarbirBains',
  linktree: 'https://linktr.ee/HarBunz',
  // The resume download. Put the phone-free PDF at public/Harbir-Bains-Resume.pdf.
  resume: '/Harbir-Bains-Resume.pdf',
};

export type Decision = {
  id: string;
  short: string; // the selection tag's name
  title: string;
  why: string;
};

// Progresso's convenience decisions, each one shipped in the app.
export const decisions: Decision[] = [
  {
    id: 'autosave',
    short: 'Saves as you type',
    title: 'Sets save as they’re typed.',
    why: 'There’s no checkmark to tap between sets. Fill in the weight and reps and it’s logged.',
  },
  {
    id: 'swipe',
    short: 'Swipe, then Undo',
    title: 'A set is removed with a swipe.',
    why: 'Undo is right there, so nothing stops you to ask “are you sure?”',
  },
  {
    id: 'last-time',
    short: 'Last time, one tap',
    title: 'Last session waits beside each new set.',
    why: 'It shows faintly, never pre-filled for you. One tap copies it in.',
  },
  {
    id: 'guided',
    short: 'One exercise at a time',
    title: 'A planned day runs one exercise at a time.',
    why: 'Only what you’re doing is open. The next exercise waits in Up Next, one tap away.',
  },
  {
    id: 'progression',
    short: 'Earned, then said',
    title: 'It tells you to go up only once you’ve earned it.',
    why: '“Hit 13! Go up in weight today.” It never tells anyone to go lighter.',
  },
  {
    id: 'search',
    short: 'Search speaks gym',
    title: 'Search understands how lifters type.',
    why: '“db”, “rdl” and “ohp” find what you mean, typos too. It runs on the phone, with no network.',
  },
  {
    id: 'missing',
    short: 'Missing isn’t zero',
    title: 'A day you didn’t log is missing, not zero.',
    why: 'Your weekly calories never count an empty day as a day you ate nothing.',
  },
  {
    id: 'whole',
    short: 'Pages arrive whole',
    title: 'Pages arrive whole.',
    why: 'Nothing pops in piece by piece. The app waits a moment and shows everything at once.',
  },
];

export const progresso = {
  summary:
    'A fitness app for iPhone and Android: workouts, food, progress and the people you train with. I lead it and decide how every feature behaves, then build it.',
  status: 'In active development',
  since: 'Aug 2025 – now',
  stack: [
    'React Native',
    'Expo',
    'TypeScript',
    'NestJS',
    'PostgreSQL on Supabase',
    'Row-level security',
    'RevenueCat',
    'EAS',
  ],
};

/** A feature's glyph (Icon.astro). */
export type FeatureIcon =
  | 'dumbbell'
  | 'trend'
  | 'utensils'
  | 'activity'
  | 'network'
  | 'chart'
  | 'mobile'
  | 'wrench'
  | 'trophy'
  | 'search'
  | 'database'
  | 'workflow'
  | 'users'
  | 'doc'
  | 'image'
  | 'mail';

export type Project = {
  id: string;
  name: string;
  kind: string;
  /** Its drawing (ProjectArt.astro), until its folder has a cover: Progresso's mark on its own
   *  ground, SDM's bracket, StockFlow's stock, or a website's browser window round its owner's
   *  mark (`site`). */
  art: 'progresso' | 'bracket' | 'stock' | 'site';
  // A website's owner's mark, on the mark's own ground.
  site?: { mark: ImageMetadata; ground: string };
  /** The shape its pictures come in, for its Gallery: phone screens (tall) or wide ones (a
   *  browser's). The pictures themselves are its folder's (gallery.ts). */
  shape: 'phone' | 'wide';
  // What its sheet shows, all Harbir's to send (his call, 2026-12-20: the old material taken out
  // so the sheet's design comes first). Until each comes, it's a "to fill in" spot.
  role?: string;
  dates?: string;
  /** Its own logo and the ground it stands on, in its tile's top left corner. */
  logo?: { mark: ImageMetadata; ground: string };
  /** Said over its tile's picture, where something's coming (still in development, a redesign):
   *  `short` where the tile is too small for it. */
  badge?: { text: string; short?: string };
  /** Where it stands (e.g. In active development). */
  status?: string;
  /** Facts beside its status, as chips (e.g. who used it). */
  facts?: string[];
  /** What it set out to do. */
  objective?: string;
  /** The problem it took on, and how it solved it. */
  problem?: string[];
  solution?: string[];
  /** Why he built it: the reason he leads with first (shown large), then the rest. */
  motivation?: { title: string; line: string }[];
  /** 'stage' shows every picture as a window on a 3D stage with a dock of them all under it. */
  display?: 'stage';
  /** Up to three of its pictures, by file name, for its tile and the top of its sheet: the one in
   *  front first. */
  cover?: string[];
  /** Its own colour ("r g b"), for the light under its pictures. */
  accent?: string;
  /** Its pictures' words (gallery.ts has the pictures): each by its file's name, with a title and a
   *  line on what it shows, in the order shown; `featured` ones lead the Gallery, fanned out large. */
  pictures?: { file: string; title: string; line: string; featured?: boolean }[];
  /** What it does: its key features, each with its glyph and points. */
  features?: { name: string; icon: FeatureIcon; points: string[] }[];
  /** More it does, a few words each. */
  more?: string[];
  /** What's next for it, a few words each. */
  next?: string[];
  /** How it came together: each step and its points. */
  process?: { step: string; points: string[] }[];
  /** What was hard about building it. */
  challenges?: string[];
  /** What it's built with, in groups. */
  stack?: { group: string; items: string[] }[];
  /** What he learned building it: each a title and a line. */
  learned?: { title: string; line: string }[];
  /** A live link or public repo, if there is one. */
  link?: string;
};

// Every project, in the order the Projects grid shows them: Progresso first.
export const projects: Project[] = [
  {
    id: 'progresso',
    name: 'Progresso',
    kind: 'Fitness app',
    art: 'progresso',
    shape: 'phone',
    // He founded it (2026-12-20: "center the role around that").
    role: 'Founder & developer',
    dates: progresso.since,
    badge: { text: 'In development' },
    status: progresso.status,
    facts: ['In TestFlight'],
    // His ask (2026-12-20): the logo on its tile.
    logo: { mark: progressoMark, ground: '#12110f' },
    // Its picture: three of its own screens, in its amber.
    accent: '232 160 72',
    cover: ['exercise-guide', 'feed', 'nutrition'],
    // His shorter portfolio version (2026-12-20).
    objective:
      'Build an intelligent fitness ecosystem that combines workout tracking, nutrition management, and AI-driven analytics to help users train smarter, track progress, and achieve their fitness goals.',
    // His reasons (2026-12-20), the one he wanted to lead with first.
    motivation: [
      {
        title: 'Solving problems I’ve experienced firsthand',
        line: 'As someone who regularly trains and tracks progressive overload, I wanted to build the kind of tool I would genuinely want to use.',
      },
      {
        title: 'A better approach to progressive overload',
        line: 'Tracking strength progression should feel intuitive, accurate and meaningful.',
      },
      {
        title: 'Turning data into actionable insights',
        line: 'Most fitness apps collect information. I wanted Progresso to help people understand what their data actually means.',
      },
      {
        title: 'Bridging workout and nutrition tracking',
        line: 'Training performance and nutritional habits, brought together in one platform.',
      },
      {
        title: 'Making fitness measurable',
        line: 'A clear picture of progress through performance analytics, personal records, muscle group tracking and historical trends.',
      },
      {
        title: 'Creating a more personalized experience',
        line: 'A platform that adapts to different training styles, experience levels, goals and preferences.',
      },
      {
        title: 'Applying AI to everyday fitness',
        line: 'Exploring how AI can make tracking smarter through personalized insights, recommendations and analysis.',
      },
      {
        title: 'Building beyond a traditional fitness tracker',
        line: 'A connected fitness ecosystem that brings analytics, social, wearables and intelligent coaching together.',
      },
    ],
    // His screenshots (2026-12-20), friends' photos blurred: his four best fanned out first.
    pictures: [
      {
        file: 'feed',
        title: 'Feed',
        line: 'Your next split day waits at the top, one tap from starting, with today’s steps beside the greeting. Friends’ workouts follow, each with its top sets.',
        featured: true,
      },
      {
        file: 'exercise-guide',
        title: 'Exercise guide',
        line: 'Every exercise opens on its demonstration, with the muscles it works and the steps to do it. Your PRs and logs for it are a tap away.',
        featured: true,
      },
      {
        file: 'nutrition',
        title: 'Nutrition',
        line: 'The day against your targets: calories, protein, carbs and fat, the week’s logging at a glance, and vitamins and minerals one tap down.',
        featured: true,
      },
      {
        file: 'share-card',
        title: 'Share card',
        line: 'A finished workout becomes a story card of its top sets, PRs marked, over a background or a photo of your own.',
        featured: true,
      },
      { file: 'splits', title: 'Workout splits', line: 'Your active split with its next day marked, and Find My Split to suggest a new one from your goals.' },
      { file: 'calendar', title: 'Workout history', line: 'Every workout and rest day on the calendar, the month’s totals under it, then your recent workouts.' },
      { file: 'exercise-library', title: 'Exercise library', line: '1,516 exercises and 91 machines, filtered by muscle and equipment, built-in and your own side by side.' },
      { file: 'log-food', title: 'Log food', line: 'Four ways to log from one button: scan a barcode, search, describe a food for an AI estimate, or enter it quickly.' },
      { file: 'day-foods', title: 'A day’s foods', line: 'Everything logged that day, with its photo, amount and macros, under the day’s totals.' },
      { file: 'achievements', title: 'Achievements', line: 'Earned from what you log, each with its level and the points it paid toward your rank.' },
      { file: 'leaderboard', title: 'Leaderboard', line: 'You and the people you follow, ranked by rank points, weight lifted, sets or workouts.' },
      { file: 'menu', title: 'Menu', line: 'Everything beyond the tabs in one place: past workouts, achievements, the leaderboard, splits and the exercise library.' },
    ],
    // His key features (2026-12-20), each point as the app does it: no rest timers and no estimated
    // 1 rep max (Progresso keeps only true ones), so those two are told as it is.
    features: [
      {
        name: 'Live workout tracking',
        icon: 'dumbbell',
        points: [
          'Real-time logging, saved as you type',
          'Weight, sets and reps, with last session beside each set',
          'Drop sets, supersets and warm-ups',
          'Custom exercises and workout splits',
        ],
      },
      {
        name: 'Progressive overload analytics',
        icon: 'trend',
        points: [
          'Strength progression tracked over time',
          'Personal records (PRs), marked as they happen',
          'True 1 rep maxes, never estimated',
          'Every past session to compare against',
        ],
      },
      {
        name: 'Nutrition & macro tracking',
        icon: 'utensils',
        points: [
          'Daily calorie tracking, with a weekly budget',
          'Protein, carbohydrate and fat tracking',
          'USDA and Open Food Facts databases, and barcode scanning',
          'Daily nutrition goals',
        ],
      },
      {
        name: 'Muscle group analytics',
        icon: 'activity',
        points: [
          'An interactive muscle heat map, turned by hand',
          'Training frequency and volume for every muscle',
          'The muscles you haven’t trained lately, at a glance',
          'Each muscle’s own page, with the exercises behind it',
        ],
      },
    ],
    more: [
      'Social feed and workout sharing',
      'Achievements, ranks and leaderboards',
      'Workout history and trends',
      'Split recommendations',
      'Apple Watch data through Apple Health',
      'Exercise demonstrations',
      'AI food estimates',
      'Trainer mode',
    ],
    // Every one in its package files (apps/mobile, apps/api, the root) or its docs.
    stack: [
      {
        group: 'App',
        items: ['React Native', 'Expo', 'TypeScript', 'React Navigation', 'Reanimated', 'Gesture Handler', 'Expo Notifications', 'Expo Widgets'],
      },
      { group: 'Server', items: ['Node.js', 'NestJS', 'Fastify', 'Render'] },
      { group: 'Data', items: ['PostgreSQL', 'Supabase Auth & Storage', 'Row-level security', 'pg_cron'] },
      {
        group: 'Integrations',
        items: ['Apple HealthKit', 'Health Connect', 'USDA FoodData Central', 'Open Food Facts', 'Sentry'],
      },
      {
        group: 'Tooling',
        items: ['EAS Build', 'TestFlight', 'Jest', 'ESLint & Prettier', 'Git & GitHub', 'Claude Code', 'Python'],
      },
    ],
    // Written at his ask (2026-12-20), each from something that happened building it.
    learned: [
      {
        title: 'Put the rules where the data lives',
        line: 'Row-level security and database triggers keep records right whichever screen or service writes them, so correctness never depends on remembering to check.',
      },
      {
        title: 'Missing isn’t zero',
        line: 'Whether an empty day counts as nothing eaten decides if the analytics tell the truth. Small modelling choices carry big consequences.',
      },
      {
        title: 'Test what actually ships',
        line: 'Builds that passed every test still crashed on a real phone. Now I check the built app on a device, not just the code.',
      },
      {
        title: 'Less friction beats more features',
        line: 'Saving sets as they’re typed and trading confirm dialogs for Undo did more for logging than any new screen could.',
      },
      {
        title: 'Plan for the data that already exists',
        line: 'Every change ships as a migration that keeps old workouts, records and earned achievements whole, not just the feature being added.',
      },
      {
        title: 'Build with AI, but own every change',
        line: 'AI tools sped up development; precise specs and reviewing every change are what kept the product right.',
      },
    ],
  },
  // His write-up (2026-12-20); its dates and reach from his resume.
  {
    id: 'sdm',
    name: 'SDM World Cup',
    kind: 'Tournament app',
    art: 'bracket',
    shape: 'phone',
    link: 'https://sdmworldcup.ca/dashboard',
    role: 'Founder & full-stack developer',
    dates: 'Jun – Jul 2026',
    status: 'Live',
    facts: ['60+ users across 3 stores'],
    // His screenshots (2026-12-20), the ones that say most about it first, fanned out large.
    accent: '251 188 36',
    cover: ['04-landing', '02-dashboard', '03-scoring'],
    pictures: [
      {
        file: '01-bracket',
        title: 'The bracket',
        line: 'The whole knockout stage on one board, from the Round of 32 to the Final, each pick marked right or wrong as results come in.',
        featured: true,
      },
      {
        file: '02-dashboard',
        title: 'Dashboard',
        line: 'The current leaders, their points and the most each can finish with, with your own bracket one tap away.',
        featured: true,
      },
      {
        file: '03-scoring',
        title: 'Scoring',
        line: 'Every correct winner earns points, worth more each round, with a worked example and the 111-point maximum spelled out.',
        featured: true,
      },
      {
        file: '04-landing',
        title: 'Landing page',
        line: 'The challenge explained in one screen, with a way in and a way to see how it works.',
        featured: true,
      },
      { file: '05-sign-in', title: 'Sign in', line: 'Email or Google, with a clear way to create an account for anyone new.' },
      { file: '06-prize-timeline', title: 'Prize and timeline', line: 'What the winner takes home, and when brackets open and close.' },
      { file: '07-complete-bracket', title: 'Making picks', line: 'Pick a winner and that team moves on by itself, every choice saved as it’s made.' },
      { file: '08-submit-follow', title: 'Submit and follow', line: 'A submitted bracket locks; then scores and rankings update as results are entered.' },
      { file: '09-tie-breakers', title: 'Tie-breakers', line: 'The champion pick decides first, then total correct picks, then who submitted earliest.' },
      { file: '10-menu', title: 'Menu', line: 'Everything a participant needs, with the admin’s teams, match results and feedback below.' },
      { file: '11-home-screen', title: 'Add to home screen', line: 'Steps for iPhone and Android, so it opens like any other app.' },
    ],
    objective:
      'Design and develop a centralized FIFA World Cup prediction platform where Shoppers Drug Mart employees across stores build brackets, predict knockout results and compete on one shared leaderboard, with scoring, rankings and administration automated.',
    problem: [
      'Run on spreadsheets, a multi-store tournament makes predictions, scoring and standings hard to manage.',
      'Participants get little view of the standings or anyone else’s picks.',
      'Administrators would keep the results and work out every score by hand.',
    ],
    solution: [
      'One platform that runs the whole prediction competition.',
      'Scores and the leaderboard update automatically from the results an admin enters.',
      'An interactive bracket view and a profile for every participant.',
      'Admin tools that take the manual work out of running it.',
    ],
    motivation: [
      {
        title: 'A real product for real people',
        line: 'I wanted to take a real-world problem from concept through design, development and deployment to something coworkers across three stores actually used.',
      },
      {
        title: 'Bringing coworkers together',
        line: 'Something interactive that could bring employees from different stores together through a shared competition.',
      },
      {
        title: 'Filling a gap',
        line: 'Prediction games often lack a central leaderboard, automated scoring and a proper admin experience.',
      },
      {
        title: 'Beyond a portfolio demo',
        line: 'A chance to build, deploy and maintain a product, and to put my full-stack and UI/UX skills in front of real users.',
      },
    ],
    features: [
      {
        name: 'Tournament & bracket management',
        icon: 'network',
        points: [
          'An interactive knockout bracket following the official World Cup structure',
          'Guided bracket creation through a mobile-first selection wizard',
          'An ESPN-inspired bracket view with pan and zoom',
          'Teams advance automatically as results come in',
        ],
      },
      {
        name: 'Scoring & leaderboards',
        icon: 'chart',
        points: [
          'Every submitted prediction scored automatically, out of a possible 111 points',
          'A live leaderboard with dense ranking and ties handled',
          'Scores recalculated automatically when a result changes',
          'Prize Contention: who can still mathematically finish in the top 3',
        ],
      },
      {
        name: 'User experience',
        icon: 'mobile',
        points: [
          'A responsive, mobile-first interface',
          'Personal dashboards and participant profiles',
          'Everyone else’s brackets, once yours is in',
          'Correct and incorrect picks marked at a glance',
        ],
      },
      {
        name: 'Administration',
        icon: 'wrench',
        points: [
          'Separate admin and participant experiences, by role',
          'Match results managed from an admin dashboard',
          'Manual and automatic score recalculation',
          'Tournament settings and participant management',
        ],
      },
      {
        name: 'Tournament completion',
        icon: 'trophy',
        points: [
          'A podium recognizing the winners',
          'Feedback from every participant: a 1–5 star rating and optional comments',
          'Tournament-wide email notifications',
        ],
      },
    ],
    next: [
      'A tournament archive and Hall of Champions',
      'Reusable setup for future competitions',
      'Engagement and prediction-accuracy analytics',
      'Deeper feedback reporting',
      'Custom tournament branding',
      'Security, performance and accessibility work',
    ],
    // Base44 runs the hosting, sign-in and data (his note: say so, claim no custom backend).
    stack: [
      { group: 'Platform', items: ['Base44', 'Base44 authentication', 'Base44 data entities', 'Base44 hosting'] },
      { group: 'Front end', items: ['React', 'JavaScript', 'CSS', 'Responsive design'] },
      { group: 'Logic', items: ['JavaScript backend functions'] },
      { group: 'Domain', items: ['SDMworldcup.ca'] },
    ],
    process: [
      {
        step: 'Research & planning',
        points: [
          'Reviewed World Cup bracket formats and tournament structures',
          'Set the rules, scoring and leaderboard requirements',
          'Mapped the participant and admin workflows',
        ],
      },
      {
        step: 'UI/UX design',
        points: [
          'Put mobile navigation and usability first',
          'A guided bracket builder instead of a complex bracket to fill in',
          'An ESPN-inspired layout for reviewing brackets and progress',
        ],
      },
      {
        step: 'Core development',
        points: [
          'Tournament data structures and match relationships',
          'Prediction submission and scoring',
          'Leaderboard ranking, ties and admin match management',
        ],
      },
      {
        step: 'Testing & iteration',
        points: [
          'Tested bracket progression and scoring edge cases',
          'Refined layouts, navigation and interactions',
          'Improved it throughout from participants’ feedback',
        ],
      },
    ],
    // Written from his write-up (2026-12-20), as Progresso's were at his ask.
    learned: [
      {
        title: 'Guide people through complexity',
        line: 'A step-by-step wizard made a full knockout bracket easy to fill in on a phone, where the bracket itself would have been overwhelming.',
      },
      {
        title: 'The edge cases are the product',
        line: 'Ties, dense ranking and who can still reach the podium took more care than the happy path, and decide whether people trust the standings.',
      },
      {
        title: 'Real users sharpen the design',
        line: 'Feedback from coworkers across three stores shaped layouts, navigation and interactions all the way through.',
      },
      {
        title: 'Pick the right foundation',
        line: 'Building on Base44 let me spend my time on the bracket, scoring and admin experience rather than infrastructure.',
      },
    ],
  },
  // His write-up (2026-12-20); its dates from his resume. The store's number left out.
  {
    id: 'stockflow',
    name: 'StockFlow',
    kind: 'Inventory platform',
    art: 'stock',
    shape: 'wide',
    role: 'Founder & full-stack developer',
    dates: 'Aug – Oct 2026',
    badge: { text: 'In development' },
    status: 'In active development',
    facts: ['Preparing for deployment', '313 automated tests passing'],
    // His screenshots (2026-12-20), the ones that say most about it first.
    display: 'stage',
    accent: '230 32 46',
    cover: ['01-dashboard', '02-products', '04-inventory'],
    pictures: [
      { file: '01-dashboard', title: 'Dashboard', line: 'The store at a glance: products, pending reviews and recent activity, with search, barcode scanning and the everyday jobs one click away.' },
      { file: '02-products', title: 'Product catalog', line: 'All 123 products with their pictures and UPCs, searchable by name or the last four digits.' },
      { file: '03-find-product', title: 'Find a product', line: 'Type four digits from a UPC and the product it belongs to comes straight up.' },
      { file: '04-inventory', title: 'Inventory', line: 'Stock in one table, filtered by type, by brand or by anything running below a number you set.' },
      { file: '05-ebo-list', title: 'Empty Box Program list', line: 'The reference catalog for the program: every product employees may come across, with its brand, type and UPC.' },
      { file: '06-product-management', title: 'Product management', line: 'Managers add, edit or deactivate any product in the catalog.' },
      { file: '07-admin', title: 'Admin', line: 'Pending stock reviews first, then inventory set one product at a time or all at once from a CSV.' },
      { file: '08-activity', title: 'Activity log', line: 'An audit trail of stock, reviews, products and users, filtered by date or by who did it.' },
      { file: '09-reports', title: 'Reports', line: 'Where units removed, units restocked and stock accuracy build up as inventory moves.' },
      { file: '11-sign-in', title: 'Sign in', line: 'One way in for employees and managers, each with an ID of their own.' },
      // Last, so it stands beside the Dashboard on the stage: the sign-in page is empty at its edges.
      { file: '10-locations', title: 'Locations', line: 'Aisles and shelves, so inventory can be organized by where it sits.' },
    ],
    objective:
      'Develop a centralized inventory platform that digitizes the Empty Box Program (EBO) and simplifies back-room inventory for retail employees and managers, with product lookup, stock removal workflows, admin controls and an auditable record of every change.',
    problem: [
      'Spreadsheet-based inventory makes it hard to keep counts accurate, see what changed and know who removed what.',
      'Manual processes make it harder for managers to review discrepancies and keep a reliable history.',
    ],
    solution: [
      'Employees find products and record stock removals.',
      'Managers set up and adjust inventory, review discrepancies and manage the catalog.',
      'Every change is recorded as a transaction, never a silently overwritten quantity.',
      'Admin actions and review decisions are kept in an activity and audit history.',
    ],
    motivation: [
      {
        title: 'Solving a problem I saw at work',
        line: 'In a retail back room I knew well, I saw how product lookup and inventory tracking could work better, and wanted to build the system that did it.',
      },
      {
        title: 'One system, not scattered spreadsheets',
        line: 'Replacing fragmented, spreadsheet-dependent workflows with one central, digital place.',
      },
      {
        title: 'Clear accountability',
        line: 'Making it clear who removed what from back-room inventory, and when.',
      },
      {
        title: 'Software for real operations',
        line: 'Exploring how full-stack software can solve practical operational problems in an environment I knew.',
      },
    ],
    features: [
      {
        name: 'Product catalog & barcode lookup',
        icon: 'search',
        points: [
          '123 products across 13 categories',
          'Full UPC barcode lookup and a four-digit UPC search',
          'Search by name, brand and product type',
          'A detail page for every product, with its inventory',
        ],
      },
      {
        name: 'Inventory management',
        icon: 'database',
        points: [
          'Real-time quantity tracking',
          'Initial setup and manual stock adjustments',
          'CSV inventory imports',
          'An immutable transaction history, with strict quantity filters',
        ],
      },
      {
        name: 'Empty Box Program workflow',
        icon: 'workflow',
        points: [
          'Employee-confirmed stock removal',
          'A separate manager and customer removal workflow',
          'A stock review opened automatically when a removal isn’t confirmed',
          'Managers review and resolve pending discrepancies',
        ],
      },
      {
        name: 'Role-based access control',
        icon: 'users',
        points: [
          'Separate Manager and Employee experiences',
          'Manager-only administration',
          'Product, category, inventory and user management',
          'Authorization enforced on the backend',
        ],
      },
      {
        name: 'Activity, audit & reporting',
        icon: 'doc',
        points: [
          'One feed of inventory transactions, stock reviews and admin events',
          'A history of product, category and user changes',
          'Filtering and pagination',
          'Reports built from actual database records',
        ],
      },
    ],
    next: [
      'Production hosting and a custom domain',
      'Stronger sign-in protection, with rate limiting',
      'Physical count reconciliation',
      'Approved MMS data exchange',
      'Product image uploads',
      'Deeper reporting and analytics',
      'Multi-store inventory',
    ],
    stack: [
      { group: 'Frontend', items: ['React', 'TypeScript', 'Vite', 'Tailwind CSS'] },
      { group: 'Backend', items: ['Node.js', 'NestJS', 'TypeScript', 'REST API'] },
      { group: 'Data & auth', items: ['PostgreSQL', 'Supabase', 'Supabase Auth', 'Prisma ORM', 'JWT / JWKS verification'] },
      { group: 'Tooling', items: ['Git & GitHub', 'VS Code', 'Claude Code', 'Jest', 'Playwright'] },
    ],
    process: [
      {
        step: 'Architecture & foundation',
        points: [
          'Separate frontend and backend apps',
          'Relational models for products, categories, users, stores, inventory, transactions and stock reviews',
          'Supabase sign-in and backend authorization',
        ],
      },
      {
        step: 'Core functionality',
        points: [
          'Product catalog APIs and UPC lookup',
          'Inventory setup, adjustments and CSV imports',
          'Employee stock removal and manager review',
        ],
      },
      {
        step: 'Administration & auditability',
        points: [
          'Manager-controlled products, categories, inventory and users',
          'One activity system built on the authoritative database records',
          'Filtering, pagination and reporting',
        ],
      },
      {
        step: 'Testing & validation',
        points: [
          'Automated tests written throughout',
          'Sign-in, permissions and inventory changes tested against the real Supabase database',
          'Regression testing across the whole app',
        ],
      },
    ],
    // Written from his write-up (2026-12-20), as Progresso's were at his ask.
    learned: [
      {
        title: 'Record changes, don’t overwrite them',
        line: 'Keeping every inventory change as a transaction made the history trustworthy and turned accountability into something you can look up.',
      },
      {
        title: 'Enforce roles on the server',
        line: 'Hiding a button isn’t security: manager-only actions are checked by the backend on every request.',
      },
      {
        title: 'Foundation first',
        line: 'Building the database and backend before the screens meant every workflow sat on rules that were already tested.',
      },
      {
        title: 'Test against the real thing',
        line: 'Testing sign-in, permissions and inventory changes against the real Supabase database, 313 tests in all, made each new phase safe to build on.',
      },
    ],
  },
  // His write-up (2026-12-20). Base44 builds and hosts it (its page loads from Base44's servers);
  // what's his is the direction, design, prompting and refinement.
  {
    id: 'rahimstudios-site',
    name: 'RahimStudios',
    kind: 'Website',
    art: 'site',
    site: { mark: rahimstudiosMark, ground: '#160d01' },
    shape: 'wide',
    link: 'https://rahimstudios.ca',
    role: 'Designer & developer',
    status: 'Live',
    // His ask (2026-12-20): a full redesign and update is on its way.
    badge: { text: 'Redesign coming soon', short: 'Redesign soon' },
    facts: ['Full redesign coming soon', 'Built with AI-assisted development'],
    // Its picture: three of its own pages, in its gold.
    accent: '196 154 92',
    cover: ['01-home', '02-selected-works', '03-services'],
    // His screenshots of the site (2026-12-20), shown together in browser windows.
    pictures: [
      {
        file: '01-home',
        title: 'Home',
        line: 'Film photography and Super 8 videography, its sessions and a way to inquire about a date, all on the first screen.',
      },
      {
        file: '02-selected-works',
        title: 'Selected works',
        line: 'The studio’s work shown large, in a calm grid on a dark ground.',
      },
      {
        file: '03-services',
        title: 'Services',
        line: 'Weddings, engagements, maternity and lifestyle sessions, each with a line on what it’s like.',
      },
      {
        file: '04-inquiry',
        title: 'Inquiry form',
        line: 'The date, the session and the couple’s vision, gathered so the studio can follow up personally.',
      },
    ],
    objective:
      'Establish a professional online presence for Rahim Studios that showcases its services, creative work and brand, and turns visitors into potential clients.',
    motivation: [
      {
        title: 'Turning visitors into clients',
        line: 'I wanted prospective clients to discover the studio easily and get in touch without friction.',
      },
      {
        title: 'One home for the studio',
        line: 'A central digital presence instead of a scattered one.',
      },
      {
        title: 'Showing the work better',
        line: 'Improving how the studio’s services and creative work are presented.',
      },
      {
        title: 'A site that feels like the brand',
        line: 'A visually engaging experience that reflects the studio’s identity.',
      },
    ],
    features: [
      {
        name: 'Services & portfolio',
        icon: 'image',
        points: ['A showcase of the studio’s services', 'A visual portfolio and project gallery', 'Images and video throughout'],
      },
      {
        name: 'Interactive, responsive design',
        icon: 'mobile',
        points: ['Interactive UI elements', 'Responsive layouts for every screen'],
      },
      {
        name: 'Contact & inquiries',
        icon: 'mail',
        points: ['Contact and inquiry functionality, so visitors can reach the studio directly'],
      },
    ],
    next: ['A full redesign and update', 'More interactive experiences', 'Better portfolio filtering', 'More dynamic content', 'Performance and SEO improvements'],
    stack: [
      { group: 'Platform', items: ['Base44', 'Base44 hosting'] },
      { group: 'Development', items: ['AI-assisted development', 'Prompt engineering'] },
      { group: 'Frontend', items: ['Base44-generated components, customized'] },
    ],
    // His part (his "My role"), as the steps it came together in.
    process: [
      {
        step: 'Architecture & planning',
        points: ['Planned the site’s architecture', 'Organized its content and set the visual direction'],
      },
      {
        step: 'UI/UX design',
        points: ['Designed the interface and the experience', 'Implemented the design across the site'],
      },
      {
        step: 'AI-assisted build',
        points: ['Prompt engineering and AI-assisted development', 'Customized the frontend beyond what was generated'],
      },
      {
        step: 'Testing & refinement',
        points: ['Tested across screens and devices', 'Refined layouts and components until they held together'],
      },
    ],
    challenges: [
      'Translating creative ideas into functional interfaces',
      'Keeping the visuals consistent',
      'Balancing aesthetics with usability',
      'Refining AI-generated layouts and components',
      'Making it behave well at every screen size',
    ],
    // Written from his write-up (2026-12-20), as Progresso's were at his ask.
    learned: [
      {
        title: 'Direct the AI, don’t follow it',
        line: 'Prompting put layouts on the page fast; the design happened in deciding what to keep, what to change and why.',
      },
      {
        title: 'Consistency is a decision',
        line: 'Generated components drift apart unless type, spacing and imagery follow rules set up front and checked on every page.',
      },
      {
        title: 'Beautiful has to work too',
        line: 'An image-rich, brand-led site still has to load well, read clearly and make getting in touch obvious on a phone.',
      },
    ],
  },
];

/** A transferable skill's glyph (Icon.astro). */
export type CarryIcon = 'search' | 'scale' | 'window' | 'target' | 'wrench' | 'flask' | 'network' | 'doc' | 'headset' | 'timer' | 'message' | 'users';

// One job or side hustle, told as its own section: what it is, what I did, what I learned.
// `draft: true` marks a section whose details Harbir hasn't sent yet: the page shows each
// missing part as a marked "to fill in" spot, never made-up text.
export type Story = {
  id: string;
  title: string;
  org?: string;
  place?: string;
  dates?: string;
  summary: string;
  did: string[];
  learned: string[];
  /** A job's own skills: the ones he used on that job, shown as chips in its sheet. */
  skills?: string[];
  /** What carries over from a job: each skill, its glyph, and how it helps him bring someone's
   *  vision to life through tech. Until a job has them its sheet shows a "to fill in" spot. */
  transferable?: { skill: string; icon: CarryIcon; how: string }[];
  /** A picture of the job (Harbir's), shown in its card and sheet in place of the drawing: whole,
   *  over a blurred copy of itself (or `ground`, a mark's plain colour, running on round it), scaled
   *  by `zoom` about `focus` (x% y%) to its best part. A side hustle's stands whole down the left
   *  of its sheet; one too wide for that has its best part there instead (`tall`: the part's shape,
   *  width over height, and where in the photo it is). `words` marks a picture with words in it,
   *  which are never cut (Graphic.astro): how much of its width they need, where their middle is,
   *  and what it says. */
  photo?: { src: ImageMetadata; zoom?: number; focus?: string; ground?: string; tall?: { ratio: number; focus: string }; words?: { share: number; middle: number; alt: string } };
  /** A side hustle's video (his own, in public/media/): a short muted loop on its card and in its
   *  sheet in place of a photo, with `poster` its first frame and `ratio` its shape (width over
   *  height). `focus` frames it on the card. */
  video?: { src: string; poster: string; ratio: number; focus?: string };
  links?: { label: string; href: string }[];
  /** Athlete's tabs, a sport each (AthleteTabs.astro). */
  sports?: Sport[];
  /** Guitar's sheet, a scene of its own (GuitarScene.astro): how long he's played, what about it,
   *  what he plays, his pages, and his videos on a stage beside his photo. */
  scene?: {
    years: number;
    about: string;
    kinds: string[];
    pages: { on: 'TikTok' | 'Instagram' | 'YouTube'; mark: 'tiktok' | 'instagram' | 'youtube'; handle: string; href: string }[];
    films: { src: string; poster: string; alt: string }[];
  };
  /** A side hustle's glyph, on its card and in the chapter's index. */
  icon?: 'cap' | 'guitar' | 'dumbbell' | 'car' | 'basketball';
  /** Personal training's own tabs in its sheet (CoachingTabs.astro), his photo whole beside them. */
  coaching?: Coaching;
  /** Tutor's, the same way (TutoringTabs.astro). */
  tutoring?: Tutoring;
  draft?: boolean;
};

/** A film of his told in stages (Film.astro): each with when it starts, in seconds. */
export type FilmData = {
  src: string;
  poster: string;
  /** What it shows, for a screen reader. */
  label: string;
  stages: { at: number; name: string; line: string }[];
};
/** One of his other credentials (Reel.astro): a photo, or a silent loop. */
export type ReelItem = {
  alt: string;
  photo?: ImageMetadata;
  film?: { src: string; poster: string };
};
export type Coaching = {
  credentials: { statement: string; film: FilmData; more: ReelItem[] };
  /** How he trains his clients. */
  method: {
    statement: string;
    figures: { figure: string; label: string }[];
    ways: { title: string; line: string }[];
    clients: { statement: string; kinds: { title: string; line: string }[]; result: string };
    /** What Progresso does for them, beside its logo. */
    app: { title: string; line: string };
  };
};

/** One of his sports: what he says of it, and its figures and picture where he's sent them. */
export type Sport = {
  id: 'gym' | 'running' | 'basketball' | 'swimming';
  label: string;
  say: string;
  line: string;
  figures?: { figure: string; unit?: string; label: string }[];
  photo?: { src: ImageMetadata; alt: string; focus?: string };
  /** Who he plays for, with a line-up of photos each (Lineup.astro). */
  teams?: Team[];
};
/** A team of his: his number, and its photos, `at` how far across each he is (0 to 1). */
export type Team = { number: string; name: string; photos: { src: ImageMetadata; alt: string; at: number }[] };
export type Tutoring = {
  teach: {
    statement: string;
    /** What he teaches, each set large with what it is under it. */
    subjects: { name: string; label: string }[];
    students: { title: string; kinds: { title: string; line: string }[] };
    math: { title: string; topics: string[] };
  };
  how: { statement: string; ways: { title: string; line: string }[] };
};

/** A job goes by its place (its `org`), anything else by its title. */
export const orgName = (s: Story) => s.org ?? s.title;

// Jobs, newest first. Facts come from the resume; "learned" is Harbir's to write.
export const jobs: Story[] = [
  {
    id: 'inetcom',
    // (His resume says Engineer; his call, 2026-12-20: not that word here.)
    title: 'Systems Integration Specialist',
    org: 'INETCOM Inc.',
    place: 'Brampton, ON',
    dates: 'Aug 2024 – May 2026',
    summary: 'Configured and integrated connected systems, and made sure they worked together end to end.',
    // The store front, its sign brought up.
    photo: { src: inetcomStore, zoom: 1.55, focus: '50% 30%' },
    did: [
      'Configured and integrated interconnected systems, applying networking, TCP/IP and system configuration.',
      'Traced faults to their root cause to fix configuration errors and make systems more reliable.',
      'Tested hardware, network and communication interfaces, and documented every defect and fix.',
      'Streamlined troubleshooting and documentation so deployments went the same way every time.',
    ],
    learned: [],
    skills: [
      'Systems integration',
      'System configuration',
      'Networking',
      'TCP/IP',
      'Requirements analysis',
      'Functional testing',
      'Integration testing',
      'Structured debugging',
      'Root-cause analysis',
      'Technical documentation',
      'Workflow optimization',
      'System maintenance',
    ],
    transferable: [
      {
        skill: 'Debugging to the root cause',
        icon: 'wrench',
        how: 'I don’t stop at the symptom. Tracing a fault back to the setting behind it is the same habit that finds the real cause of a bug in an app.',
      },
      {
        skill: 'Testing before it ships',
        icon: 'flask',
        how: 'Checking every interface before a system went live taught me to test what I build against how people will really use it.',
      },
      {
        skill: 'Seeing the whole system',
        icon: 'network',
        how: 'Making separate systems work together end to end shapes how I design apps, services and databases that have to fit together.',
      },
      {
        skill: 'Writing it down',
        icon: 'doc',
        how: 'Documenting each defect and fix made deployments repeatable. I keep notes and docs so the next person, or the next release, picks up where I left off.',
      },
    ],
  },
  {
    id: 'rahimstudios',
    title: 'Business Development and Sales Representative',
    org: 'RahimStudios',
    // His dates (2026-12-20).
    dates: 'Dec 2025 – Sep 2026',
    summary: 'Brought in wedding and event photography clients, and built the studio’s website.',
    // The studio's mark, filling the frame (its dark ground runs on round it).
    photo: { src: rahimstudiosMark, zoom: 2.3, focus: '50% 49%', ground: '#160d01' },
    // His three lines (2026-12-20), then three drawn from them at his ask ("add more where you see fit").
    did: [
      'Generated and closed $80K+ in client revenue through lead qualification, client consultations, follow-ups, negotiation and relationship management.',
      'Acquired and converted wedding and event photography clients by finding out what each one needed and recommending a service package to fit.',
      'Designed and developed the company’s website, combining sales, customer acquisition, UI/UX and technical development to strengthen its online presence.',
      'Made outreach and follow-up calls to boost sales and inquiries.',
      'Put together package options and negotiated terms, balancing what each client wanted with what the studio could deliver.',
      'Managed each client relationship from first inquiry to booking, keeping communication clear and timely.',
    ],
    learned: [],
    skills: [
      'Consultative selling',
      'Lead qualification',
      'Client consultations',
      'Needs assessment',
      'Package recommendations',
      'Negotiation',
      'Closing',
      'Follow-ups',
      'Relationship management',
      'Customer acquisition',
      'UI/UX design',
      'Web development',
    ],
    transferable: [
      {
        skill: 'Finding the real need',
        icon: 'search',
        how: 'Consultations taught me to ask before I recommend. It’s the same work as gathering requirements before building a feature.',
      },
      {
        skill: 'Negotiating trade-offs',
        icon: 'scale',
        how: 'Balancing what a client wanted with what the studio could deliver is the same balance as scoping a feature and agreeing on what comes first.',
      },
      {
        skill: 'Building for the buyer',
        icon: 'window',
        how: 'Selling the studio’s work and building its website side by side showed me how a site should answer the questions people ask before they book.',
      },
      {
        skill: 'Owning the result',
        icon: 'target',
        how: 'Closing $80K+ taught me to measure work by what it does for the business, not just whether it shipped.',
      },
    ],
  },
  {
    id: 'shoppers',
    title: 'Supervisor, Merchandiser & Fragrance Sales',
    org: 'Shoppers Drug Mart',
    place: 'Brampton, ON',
    dates: 'Jun 2021 – now, part time',
    summary: 'Leading daily operations and the people on shift in a fast-paced store.',
    // The store in the mall, its sign in the middle.
    photo: { src: shoppersStore, zoom: 1.3, focus: '50% 42%' },
    did: [
      'Lead daily operations and customer-facing work: prioritizing tasks, solving problems and supporting the team.',
      'Keep workflows and records accurate while juggling customer and operational priorities.',
      'Work with supervisors and teammates to troubleshoot customer and operational issues.',
      'Find out what each customer needs, and explain the answer clearly.',
    ],
    learned: [],
    skills: [
      'Team leadership',
      'Daily operations',
      'Prioritization',
      'Customer service',
      'Fragrance sales',
      'Merchandising',
      'Problem solving',
      'Troubleshooting',
      'Clear communication',
      'Adaptability',
      'Record keeping',
      'Teamwork',
    ],
    transferable: [
      {
        skill: 'Understanding what people need',
        icon: 'headset',
        how: 'Years of asking customers what they’re after taught me to start with the person. I design features around who’ll use them, not what’s easiest to build.',
      },
      {
        skill: 'Prioritizing under pressure',
        icon: 'timer',
        how: 'Deciding what matters most on a busy shift is the same call as choosing what to fix or build first when time is short.',
      },
      {
        skill: 'Explaining things clearly',
        icon: 'message',
        how: 'Giving a customer a clear answer is how I write interface copy, docs and updates: plain words people can act on.',
      },
      {
        skill: 'Leading and supporting a team',
        icon: 'users',
        how: 'Running a shift and backing up teammates carries into any team I build with: sharing the load, unblocking others and owning the result.',
      },
    ],
  },
];

export const education = {
  title: 'BSc Honours, Computer Science',
  org: 'Wilfrid Laurier University',
  place: 'Waterloo, ON',
  dates: 'Graduated Aug 2026',
  line: 'Data structures & algorithms, databases, operating systems, machine learning and artificial intelligence.',
};

// Side hustles: each gets a folder in the index and a section of its own. The list is Harbir's
// (2026-12-17), in his order; each is a draft until he sends its details.
const hustle = (id: string, title: string, summary: string, extra: Partial<Story> = {}): Story => ({
  id,
  title,
  summary,
  did: [],
  learned: [],
  draft: true,
  ...extra,
});

// Each with its glyph; the ones he has photos or a video for (his own) show them on their cards. In his order:
// personal training, guitar, tutoring and sport first.
// Personal training's tabs (2026-12-20, his asks): My credentials, led by his own film (its stages
// from the film's own captions), then his photos and clips; and How I train my clients, his own
// notes on it, put more formally. The figures are his: 10+ clients, 2 to 3 days a week, 75%.
const clip = (name: string) => ({
  src: `/media/training-${name}-tile.mp4`,
  poster: `/media/training-${name}-tile.jpg`,
});
const coaching: Coaching = {
  credentials: {
    statement: 'I’ve done it myself: thin, then heavier, then leaner, then where I am now.',
    film: {
      src: '/media/training.mp4',
      poster: '/media/training-poster.jpg',
      label: 'Harbir’s own transformation: thin, then heavier, then leaner, then curling dumbbells in the gym now',
      stages: [
        { at: 0, name: 'Thin', line: 'A twig, by my own admission.' },
        { at: 4.03, name: 'Heavier', line: 'Then I put the weight on.' },
        { at: 8.03, name: 'Leaner', line: 'Then I took it back off.' },
        { at: 11.77, name: 'Now', line: 'Where the training has brought me.' },
      ],
    },
    more: [
      { film: clip('deadlift'), alt: 'Harbir deadlifting a loaded barbell at the gym' },
      { photo: physiqueFront, alt: 'Harbir’s physique from the front, in a mirror' },
      { film: clip('press'), alt: 'Harbir pressing dumbbells on a bench' },
      { photo: physiqueBack, alt: 'Harbir’s back, in a mirror' },
      { photo: physiqueHoodie, alt: 'Harbir’s physique under an open hoodie, in a mirror' },
      { film: clip('edit'), alt: 'Harbir training: presses, curls and rows, cut together' },
      { photo: physiqueLegs, alt: 'Harbir’s legs, in a mirror' },
      { photo: physiqueArm, alt: 'Harbir’s side and arm, in a mirror' },
    ],
  },
  method: {
    statement: 'The gym can look intimidating from the outside. My job is to turn it into something you enjoy, and keep.',
    figures: [
      { figure: '10+', label: 'clients, at every level' },
      { figure: '2–3', label: 'days a week is enough to change your body' },
      { figure: '75%', label: 'on plan is all a diet needs, not perfection' },
    ],
    ways: [
      {
        title: 'Built around what you enjoy',
        line: 'I find exercises you like doing and food you like eating, so it’s a plan you can keep up. You don’t have to live in the gym to be healthier and look better.',
      },
      {
        title: 'Short sessions, full effort',
        line: 'Train hard while you’re there and a workout doesn’t need to be long. What counts is the effort you put in, not the hours.',
      },
      {
        title: 'Honesty over perfection',
        line: 'It’s fine not to be strong yet. If you ate off plan, tell me: one meal doesn’t undo your progress, and knowing about it is how I can help.',
      },
    ],
    clients: {
      statement: 'Who I train',
      kinds: [
        { title: 'New to the gym', line: 'Learning the basics, and making a habit of it.' },
        { title: 'Experienced, but stuck', line: 'Already training, and looking for a way past a plateau.' },
        { title: 'Serious about losing weight', line: 'Committed to a real change, and to seeing it through.' },
      ],
      result: 'All of them are reaching their goals, and fitness has become part of how they live instead of a chore.',
    },
    app: {
      title: 'Followed on Progresso',
      line: 'I keep up with every client through the fitness app I built myself, so I know how they’re doing between sessions.',
    },
  },
};

// Tutor's tabs (2026-12-20, his notes, put in Personal training's style: high school to university,
// mostly math, MCAT and NDHCE prep, and teaching how to study, not only the material). The math
// topics are the books in his picture.
const tutoring: Tutoring = {
  teach: {
    statement: 'I tutor students from high school through university, mostly in math.',
    subjects: [
      { name: 'Math', label: 'what I teach most' },
      { name: 'MCAT', label: 'prep for the medical school entrance exam' },
      { name: 'NDHCE', label: 'prep for the national dental hygiene exam' },
    ],
    students: {
      title: 'Who I teach',
      kinds: [
        { title: 'High school', line: 'Math, at whatever level a student is at.' },
        { title: 'University', line: 'Math courses, and prep for the exams that come after them.' },
      ],
    },
    math: { title: 'The math', topics: ['Calculus', 'Linear algebra', 'Statistics'] },
  },
  how: {
    statement: 'It isn’t always about the material. Often it’s about learning how to study.',
    ways: [
      { title: 'How to study, first', line: 'I help students find a way of studying that works for them, so it’s something they can use in any course.' },
      { title: 'Then the material', line: 'When the math itself is what’s holding them back, I work through it with them.' },
      { title: 'The same for big exams', line: 'For the MCAT and the NDHCE, knowing how to prepare matters as much as what’s on the test.' },
    ],
  },
};

export const hustles: Story[] = [
  hustle('training', 'Personal training', 'Coaching people through a change I’ve made myself.', { icon: 'dumbbell', photo: { src: gymPhoto, focus: '50% 50%' }, coaching }),
  // His words and pages (2026-12-20), and his videos from TikTok, their black ends trimmed and their
  // sound levelled.
  hustle('guitar', 'Guitar', 'Fifteen years of playing.', {
    icon: 'guitar',
    photo: { src: guitarPhoto, focus: '50% 13%' },
    scene: {
      years: 15,
      about: 'I love all sorts of music, and I enjoy adding something of my own to any song I play.',
      kinds: ['Challenging solos', 'Percussive guitar', 'Live performances'],
      pages: [
        { on: 'TikTok', mark: 'tiktok', handle: '@harbirshreds', href: 'https://www.tiktok.com/@harbirshreds' },
        { on: 'Instagram', mark: 'instagram', handle: '@harbirshreds', href: 'https://www.instagram.com/harbirshreds' },
        { on: 'YouTube', mark: 'youtube', handle: '@harbirbains', href: 'https://www.youtube.com/@harbirbains' },
      ],
      films: [
        { n: 2, alt: 'Harbir playing electric guitar in a black tee, planets on the wall behind him' },
        { n: 3, alt: 'Harbir playing electric guitar in a navy tee' },
        { n: 5, alt: 'Harbir playing electric guitar in headphones and a plaid shirt' },
        { n: 1, alt: 'Harbir playing electric guitar in a white shirt, planets on the wall behind him' },
        { n: 4, alt: 'Harbir playing electric guitar in a black shirt' },
      ].map(({ n, alt }) => ({ src: `/media/guitar-${n}.mp4`, poster: `/media/guitar-${n}.jpg`, alt })),
    },
  }),
  // (His picture, 2026-12-20; what he tutors is what it says.)
  hustle('tutor', 'Tutor', 'Math, exam prep and learning how to study.', {
    icon: 'cap',
    photo: { src: tutorPhoto, tall: { ratio: 1, focus: '50% 50%' }, words: { share: 0.64, middle: 0.508, alt: 'Tutor: math and MCAT prep' } },
    tutoring,
  }),
  // His lift (2026-12-20): 3s to 15s of his video, TikTok's mark taken out, no sound.
  // His sports (2026-12-20, his ask): the gym as the life he chooses, running (a run of his, from
  // Strava: 5.00 km in 20m 33s, 4:07 /km, so 12.5 laps of a 400 m track at 1:39), basketball and
  // swimming (he teaches it and has lifeguarded). His other pictures to come.
  hustle('athlete', 'Athlete', 'The gym, running, basketball and swimming.', {
    icon: 'basketball',
    sports: [
      {
        id: 'gym',
        label: 'Gym',
        say: 'Training is a life I choose.',
        line: 'The gym is the constant, whatever else I’m playing. It isn’t something I fit in when there’s time. It’s how I live.',
      },
      {
        id: 'running',
        label: 'Running',
        say: 'Five kilometres, start to finish.',
        line: 'One lunch run, tracked on Strava. On a track that’s twelve and a half laps, each in about 1:39.',
        figures: [
          { figure: '5', unit: 'km', label: 'distance' },
          { figure: '20:33', label: 'time' },
          { figure: '4:07', unit: '/km', label: 'pace' },
        ],
        photo: { src: runPhoto, alt: 'A Strava card of Harbir’s: Lunch Run, 5.00 km in 20 minutes 33 seconds, 4:07 a kilometre' },
      },
      {
        id: 'basketball',
        label: 'Basketball',
        say: 'Fast, physical, never the same twice.',
        // (His numbers, the league, the team and the name on his back are on his jerseys.)
        line: 'It’s quick decisions, hard cuts, and playing for the people beside me, even with “The Lobster” on my back.',
        teams: [
          {
            number: '23',
            name: 'Brodie League',
            photos: [
              { src: hoopsFreeThrow, alt: 'Harbir holding the ball at the free-throw line, looking up at the rim', at: 0.47 },
              { src: hoopsPost, alt: 'Harbir holding off an opponent', at: 0.5 },
              { src: hoopsEyesUp, alt: 'Harbir in his pink and blue number 23 jersey, looking up', at: 0.48 },
              { src: hoopsDefence, alt: 'Harbir set on defence, knees bent', at: 0.46 },
              { src: hoopsTeam, alt: 'Harbir walking off with his team, from behind', at: 0.36 },
              { src: hoopsStance, alt: 'Harbir on defence, watching the play', at: 0.55 },
            ],
          },
          {
            number: '2',
            name: 'Goofy Goobers',
            photos: [
              { src: hoopsJumper, alt: 'Harbir in the air, taking a jump shot over a defender', at: 0.53 },
              { src: hoopsSpin, alt: 'Harbir spinning a basketball on his finger', at: 0.5 },
              { src: hoopsHandshake, alt: 'Harbir slapping hands with another player', at: 0.58 },
              { src: hoopsLobster, alt: 'Harbir from behind, The Lobster and number 2 on his jersey', at: 0.54 },
              { src: hoopsSquad, alt: 'The Goofy Goobers, nine of them in their team jerseys', at: 0.68 },
            ],
          },
        ],
      },
      {
        id: 'swimming',
        label: 'Swimming',
        say: 'At home in the water.',
        line: 'I swim, I teach it, and I’ve lifeguarded, so I know a pool from every side.',
        photo: { src: swimPhoto, alt: 'Harbir from behind at a pool, in an instructor’s shirt', focus: '50% 50%' },
      },
    ],
    video: { src: '/media/athlete.mp4', poster: '/media/athlete-poster.jpg', ratio: 478 / 850, focus: '50% 52%' },
  }),
];

// Social accounts beyond LinkedIn and GitHub (guitar and the rest), as Harbir sends them.
export const socials: { label: string; href: string }[] = [];

/** A tool: its maker's mark in public/tools/ (`logo`), or for a skill without one, a glyph. */
export type Tool = { name: string; logo?: string; glyph?: 'database' | 'network' | 'globe' | 'headset' | 'plug' | 'wrench' | 'flask' | 'pull-request' | 'doc' };
/** What he builds with, in the groups the toolkit in About shows (Toolkit.astro). */
export type ToolGroup = {
  id: string;
  name: string;
  /** Its glyph, on its tile and the cube. */
  icon: 'code' | 'window' | 'mobile' | 'database' | 'cloud' | 'network' | 'workflow';
  line: string;
  items: Tool[];
};
export const toolkit: ToolGroup[] = [
  {
    id: 'languages',
    name: 'Languages',
    icon: 'code',
    line: 'What I write code in.',
    items: [
      { name: 'TypeScript', logo: 'typescript' },
      { name: 'JavaScript', logo: 'javascript' },
      { name: 'Python', logo: 'python' },
      { name: 'Java', logo: 'java' },
      { name: 'SQL', glyph: 'database' },
    ],
  },
  {
    id: 'web',
    name: 'Web',
    icon: 'window',
    line: 'Sites, servers and APIs.',
    items: [
      { name: 'React', logo: 'react' },
      { name: 'Next.js', logo: 'nextjs' },
      { name: 'Node.js', logo: 'nodejs' },
      { name: 'NestJS', logo: 'nestjs' },
      { name: 'Astro', logo: 'astro' },
    ],
  },
  {
    id: 'mobile',
    name: 'Mobile',
    icon: 'mobile',
    line: 'Apps for iPhone and Android.',
    items: [
      { name: 'React Native', logo: 'react' },
      { name: 'Expo', logo: 'expo' },
    ],
  },
  {
    id: 'data',
    name: 'Data',
    icon: 'database',
    line: 'Databases, and the backends round them.',
    items: [
      { name: 'PostgreSQL', logo: 'postgresql' },
      { name: 'Supabase', logo: 'supabase' },
      { name: 'MySQL', logo: 'mysql' },
    ],
  },
  {
    id: 'cloud',
    name: 'Cloud',
    icon: 'cloud',
    line: 'Where it all runs.',
    items: [
      { name: 'AWS', logo: 'aws' },
      { name: 'Azure', logo: 'azure' },
      { name: 'Google Cloud', logo: 'googlecloud' },
    ],
  },
  {
    id: 'systems',
    name: 'Systems',
    icon: 'network',
    line: 'Networks, phone systems and the links between them.',
    items: [
      { name: 'TCP/IP', glyph: 'network' },
      { name: 'LAN/WAN', glyph: 'globe' },
      { name: 'VoIP', glyph: 'headset' },
      { name: 'Integration testing', glyph: 'plug' },
      { name: 'Troubleshooting', glyph: 'wrench' },
    ],
  },
  {
    id: 'work',
    name: 'How I work',
    icon: 'workflow',
    line: 'From the first commit to the review before it ships.',
    items: [
      { name: 'Git', logo: 'git' },
      { name: 'Testing', glyph: 'flask' },
      { name: 'Code review', glyph: 'pull-request' },
      { name: 'Technical documentation', glyph: 'doc' },
      { name: 'Claude Code', logo: 'claude' },
    ],
  },
];

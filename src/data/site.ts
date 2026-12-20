// Everything the site says lives here, so it can be changed in one place.
// Every fact comes from Harbir's resume or Progresso's own documentation (see PRODUCT.md).
import type { ImageMetadata } from 'astro';
import guitarPhoto from '../assets/harbir-guitar.jpg';
import gymPhoto from '../assets/harbir-gym.jpg';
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
  status: 'In TestFlight',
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
export type FeatureIcon = 'dumbbell' | 'trend' | 'utensils' | 'activity';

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
  /** Where it stands (e.g. In TestFlight). */
  status?: string;
  /** What it set out to do. */
  objective?: string;
  /** Why he built it: the reason he leads with first (shown large), then the rest. */
  motivation?: { title: string; line: string }[];
  /** Its pictures' words (gallery.ts has the pictures): each by its file's name, with a title and a
   *  line on what it shows, in the order shown; `featured` ones lead the Gallery, fanned out large. */
  pictures?: { file: string; title: string; line: string; featured?: boolean }[];
  /** What it does: its key features, each with its glyph and points. */
  features?: { name: string; icon: FeatureIcon; points: string[] }[];
  /** More it does, a few words each. */
  more?: string[];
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
    status: progresso.status,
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
  { id: 'sdm', name: 'SDM World Cup', kind: 'Tournament app', art: 'bracket', shape: 'wide', link: 'https://sdmworldcup.ca/dashboard' },
  { id: 'stockflow', name: 'StockFlow', kind: 'Inventory platform', art: 'stock', shape: 'wide' },
  {
    id: 'rahimstudios-site',
    name: 'RahimStudios',
    kind: 'Website',
    art: 'site',
    site: { mark: rahimstudiosMark, ground: '#160d01' },
    shape: 'wide',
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
   *  by `zoom` about `focus` (x% y%) to its best part. */
  photo?: { src: ImageMetadata; zoom?: number; focus?: string; ground?: string };
  links?: { label: string; href: string }[];
  /** A side hustle's glyph, on its card and in the chapter's index. */
  icon?: 'waves' | 'life-buoy' | 'cap' | 'guitar' | 'dumbbell' | 'car' | 'basketball';
  draft?: boolean;
};

/** A job goes by its place (its `org`), anything else by its title. */
export const orgName = (s: Story) => s.org ?? s.title;

// Jobs, newest first. Facts come from the resume; "learned" is Harbir's to write.
export const jobs: Story[] = [
  {
    id: 'inetcom',
    title: 'Systems Integration Engineer',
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

// Each with its glyph; the two he has photos for (his own) show them on their cards. In his order:
// personal training, guitar, tutoring and sport first.
export const hustles: Story[] = [
  hustle('training', 'Personal training', 'The personal training I do.', { icon: 'dumbbell', photo: { src: gymPhoto, focus: '50% 50%' } }),
  hustle('guitar', 'Guitar', 'My guitar page and its social accounts.', { icon: 'guitar', links: [], photo: { src: guitarPhoto, focus: '50% 4%' } }),
  hustle('tutor', 'Tutor', 'The tutoring I do.', { icon: 'cap' }),
  hustle('athlete', 'Athlete', 'Basketball and running.', { icon: 'basketball' }),
  hustle('swim', 'Swim instructor', 'Teaching people to swim.', { icon: 'waves' }),
  hustle('lifeguard', 'Lifeguard', 'Keeping swimmers safe.', { icon: 'life-buoy' }),
  hustle('detailing', 'Car detailing', 'The car detailing I do.', { icon: 'car' }),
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

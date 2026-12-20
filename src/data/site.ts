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
  /** What it does: each feature's name and a line on it. */
  features?: { name: string; line: string }[];
  /** What it's built with. */
  stack?: string[];
  /** What he built, and how. */
  built?: string[];
  /** What he learned building it. */
  learned?: string[];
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
    role: 'Team lead & developer',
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
    // Each one shipped in the app (Progresso's CLAUDE.md and README).
    features: [
      {
        name: 'Live workout tracking',
        line: 'Sets save as they’re typed, with last session’s numbers beside each new set, and a planned day runs one exercise at a time.',
      },
      {
        name: 'Progressive overload, built in',
        line: 'It tells you to go up in weight only once your top set passes your rep range, and marks every PR and true 1 rep max.',
      },
      {
        name: 'Splits and programs',
        line: 'Build your own split or use a hand-written program, and Find My Split suggests one from your goals, days and priorities.',
      },
      {
        name: 'Nutrition',
        line: 'Search or scan foods from USDA and Open Food Facts, with labelled AI estimates for the rest, daily targets and a weekly calorie budget.',
      },
      {
        name: 'Progress analytics',
        line: 'A muscle heat map built from the sets you log, your top sets and PRs for every exercise, cardio and weekly summaries.',
      },
      {
        name: 'Exercise library',
        line: '1,500+ exercises, each with a demonstration, and a search that understands how lifters type: “db”, “rdl”, “ohp”.',
      },
      {
        name: 'Training with friends',
        line: 'Follow friends, like and comment on their workouts, train together in live group workouts and compare on a leaderboard.',
      },
      {
        name: 'Trainer mode',
        line: 'Coaches manage their clients, set their splits and run live workouts for them, every change recorded.',
      },
    ],
    stack: progresso.stack,
    built: [
      'Led the product and built it end to end: the iPhone and Android app in React Native and Expo, a NestJS API, and PostgreSQL on Supabase.',
      'Protected each person’s data in the database itself, with row-level security and version-controlled migrations.',
      'Kept records right with database triggers that work out PRs and 1 rep maxes again whenever a set is added, changed or deleted.',
      'Built food search and barcode lookup across USDA FoodData Central and Open Food Facts, cached and rate-limited on the API.',
      'Shipped builds through EAS to TestFlight, with a forced update so every phone runs a supported version.',
    ],
  },
  { id: 'sdm', name: 'SDM World Cup', kind: 'Tournament app', art: 'bracket', shape: 'wide' },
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

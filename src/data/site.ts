// Everything the site says lives here, so it can be changed in one place.
// Every fact comes from Harbir's resume or Progresso's own documentation (see PRODUCT.md).

export const person = {
  name: 'Harbir Bains',
  role: 'Developer',
  place: 'Brampton, Ontario',
  email: 'theharbirbains@gmail.com',
  linkedin: 'https://www.linkedin.com/in/harbirbains/',
  github: 'https://github.com/theHarbirBains',
  linktree: 'https://linktr.ee/HarBunz',
  // The resume download. Put the phone-free PDF at public/Harbir-Bains-Resume.pdf.
  resume: '/Harbir-Bains-Resume.pdf',
  // The photo's place: put a square photo in public/ (e.g. /harbir.jpg) and name it here.
  photo: undefined as string | undefined,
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
  dates: string;
  role: string;
  lines: string[];
  // The screen's place: a picture in public/ (e.g. /sdm.png) replaces the sketch.
  screen?: string;
  // A live link or public repo, if there is one.
  link?: string;
};

export const projects: Project[] = [
  {
    id: 'sdm',
    name: 'SDM World Cup',
    kind: 'Tournament app',
    dates: 'Jun – Jul 2026',
    role: 'Full-stack developer',
    lines: [
      'Used by 60+ people across three Shoppers Drug Mart stores.',
      'Automates sign-ups, brackets and scoring.',
      'Its features came from what the people using it asked for.',
    ],
  },
  {
    id: 'stockflow',
    name: 'StockFlow',
    kind: 'Inventory platform',
    dates: 'Aug – Oct 2026',
    role: 'Full-stack developer',
    lines: [
      'Frontend, backend, database and sign-in, built end to end.',
      'PostgreSQL for stock, users, roles and day-to-day records.',
      'Backend APIs behind its real-time inventory workflows.',
    ],
  },
];

export type Role = {
  title: string;
  org: string;
  place: string;
  dates: string;
  line: string;
};

export const experience: Role[] = [
  {
    title: 'Systems Integration Engineer',
    org: 'INETCOM Inc.',
    place: 'Brampton, ON',
    dates: 'Aug 2024 – May 2026',
    line: 'Configured and integrated connected systems, traced faults to their root cause, and tested hardware, network and communication interfaces end to end.',
  },
  {
    title: 'Supervisor, Merchandiser & Fragrance Sales',
    org: 'Shoppers Drug Mart',
    place: 'Brampton, ON',
    dates: 'Jun 2021 – now, part time',
    line: 'Lead daily operations and the people on shift, solving customers’ problems in a fast-paced store.',
  },
  {
    title: 'BSc Honours, Computer Science',
    org: 'Wilfrid Laurier University',
    place: 'Waterloo, ON',
    dates: 'Graduated Aug 2026',
    line: 'Data structures & algorithms, databases, operating systems, machine learning and artificial intelligence.',
  },
];

export const toolkit: { group: string; items: string[] }[] = [
  { group: 'Languages', items: ['TypeScript', 'JavaScript', 'Python', 'Java', 'SQL'] },
  { group: 'Apps & web', items: ['React', 'React Native', 'Expo', 'Next.js', 'Node.js', 'NestJS', 'Astro'] },
  { group: 'Data & cloud', items: ['PostgreSQL', 'Supabase', 'MySQL', 'AWS', 'Azure', 'Google Cloud'] },
  { group: 'Systems', items: ['TCP/IP', 'LAN/WAN', 'VoIP', 'Integration testing', 'Troubleshooting'] },
  { group: 'How I work', items: ['Git', 'Testing', 'Code review', 'Technical documentation', 'Claude Code'] },
];

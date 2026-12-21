import progressoMark from '../../assets/progresso-p.png';
import type { Project } from '../types';

// What the Progresso page (pages/progresso.astro) says of it too.
export const progressoFacts = {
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

export const progresso: Project = 
{
  id: 'progresso',
  name: 'Progresso',
  kind: 'Fitness app',
  shape: 'phone',
  // He founded it (2026-12-20: "center the role around that").
  role: 'Founder & developer',
  dates: progressoFacts.since,
  badge: { text: 'In development' },
  status: progressoFacts.status,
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
};

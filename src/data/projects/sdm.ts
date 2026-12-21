import type { Project } from '../types';

// His write-up (2026-12-20); its dates and reach from his resume.
export const sdm: Project = {
  id: 'sdm',
  name: 'SDM World Cup',
  kind: 'Tournament app',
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
};

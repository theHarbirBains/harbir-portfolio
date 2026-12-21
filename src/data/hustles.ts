// What he does beyond code, in his order: personal training, guitar and tutoring.
import guitarPhoto from '../assets/harbir-guitar.jpg';
import tutorPhoto from '../assets/tutor.jpg';
import gymPhoto from '../assets/harbir-gym.jpg';
import physiqueArm from '../assets/training/arm.webp';
import physiqueBack from '../assets/training/back.webp';
import physiqueFront from '../assets/training/front.webp';
import physiqueHoodie from '../assets/training/hoodie.webp';
import physiqueLegs from '../assets/training/legs.webp';
import type { Coaching, Hustle, Tutoring } from './types';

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

export const hustles: Hustle[] = [
  {
    id: 'training',
    title: 'Personal training',
    summary: 'Coaching people through a change I’ve made myself.',
    photo: { src: gymPhoto, focus: '50% 50%' },
    coaching,
  },
  // His words and pages (2026-12-20), and his videos from TikTok, their black ends trimmed and their
  // sound levelled.
  {
    id: 'guitar',
    title: 'Guitar',
    summary: 'Fifteen years of playing.',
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
  },
  // (His picture, 2026-12-20; what he tutors is what it says.)
  {
    id: 'tutor',
    title: 'Tutor',
    summary: 'Math, exam prep and learning how to study.',
    photo: { src: tutorPhoto, tall: { ratio: 1 }, words: { share: 0.64, middle: 0.508, alt: 'Tutor: math and MCAT prep' } },
    tutoring,
  },
];

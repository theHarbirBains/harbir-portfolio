import type { Project } from '../types';

// His write-up (2026-12-20). Base44 builds and hosts it (its page loads from Base44's servers);
// what's his is the direction, design, prompting and refinement.
export const rahimstudios: Project = {
  id: 'rahimstudios-site',
  name: 'RahimStudios',
  kind: 'Website',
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
};

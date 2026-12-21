import inetcomStore from '../assets/inetcom-store.jpg';
import rahimstudiosMark from '../assets/rahimstudios-mark.jpg';
import shoppersStore from '../assets/shoppers-store.jpg';
import type { Job } from './types';

// Jobs, newest first. Facts come from the resume; "learned" is Harbir's to write.
export const jobs: Job[] = [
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

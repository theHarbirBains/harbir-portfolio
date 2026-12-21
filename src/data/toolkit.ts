// What he builds with, in the groups the toolkit in Projects shows (Toolkit.astro).
import type { ToolGroup } from './types';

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

import type { PageMeta } from '@/types/content';

export const meta = {
  title: 'Fabio Matsumoto, Senior Full Stack Engineer',
  description:
    'Frontend-heavy engineer building React and Next.js applications with a focus on performance, design systems, and e-commerce.',
  location: 'São Paulo, Brazil',
  ogImageAlt:
    'Fabio Matsumoto, Senior Full Stack Engineer based in São Paulo, Brazil',
} as const satisfies PageMeta;

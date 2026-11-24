import type { ExpertiseGroup } from '@/types/expertise';

export const expertise = [
  {
    id: 'frontend',
    title: 'Frontend',
    emphasis: 'primary',
    items: [
      'React',
      'Next.js',
      'TypeScript',
      'JavaScript',
      'Tailwind CSS',
      'Shadcn/UI',
      'React Hook Form',
      'Zod',
      'Emotion',
      'Styled Components',
    ],
  },
  {
    id: 'practices',
    title: 'Engineering practices',
    emphasis: 'primary',
    items: [
      'Frontend Architecture',
      'Design Systems',
      'Application Performance',
      'Core Web Vitals',
      'SEO',
      'Accessibility',
      'Technical Leadership',
    ],
  },
  {
    id: 'testing',
    title: 'Testing and quality',
    emphasis: 'secondary',
    items: ['Jest', 'React Testing Library', 'Playwright', 'Vitest', 'Cypress'],
  },
  {
    id: 'backend',
    title: 'Backend',
    emphasis: 'secondary',
    items: ['Node.js', 'PostgreSQL', 'MongoDB', 'Prisma'],
  },
  {
    id: 'cloud',
    title: 'Cloud and infrastructure',
    emphasis: 'secondary',
    items: ['AWS', 'Docker', 'CI/CD', 'Vercel', 'Render'],
  },
  {
    id: 'observability',
    title: 'Observability and analytics',
    emphasis: 'secondary',
    items: [
      'Datadog',
      'Splunk',
      'Google Tag Manager',
      'Meta Pixel',
      'TikTok Pixel',
    ],
  },
] as const satisfies readonly ExpertiseGroup[];

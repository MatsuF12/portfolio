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
    title: 'Prácticas de ingeniería',
    emphasis: 'primary',
    items: [
      'Arquitectura de frontend',
      'Design Systems',
      'Rendimiento de aplicaciones',
      'Core Web Vitals',
      'SEO',
      'Accesibilidad',
      'Liderazgo técnico',
    ],
  },
  {
    id: 'testing',
    title: 'Pruebas y calidad',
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
    title: 'Cloud e infraestructura',
    emphasis: 'secondary',
    items: ['AWS', 'Docker', 'CI/CD', 'Vercel', 'Render'],
  },
  {
    id: 'observability',
    title: 'Observabilidad y analítica',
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

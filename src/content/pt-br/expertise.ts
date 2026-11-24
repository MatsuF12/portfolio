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
    title: 'Práticas de engenharia',
    emphasis: 'primary',
    items: [
      'Arquitetura de frontend',
      'Design Systems',
      'Performance de aplicações',
      'Core Web Vitals',
      'SEO',
      'Acessibilidade',
      'Liderança técnica',
    ],
  },
  {
    id: 'testing',
    title: 'Testes e qualidade',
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
    title: 'Cloud e infraestrutura',
    emphasis: 'secondary',
    items: ['AWS', 'Docker', 'CI/CD', 'Vercel', 'Render'],
  },
  {
    id: 'observability',
    title: 'Observabilidade e analytics',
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

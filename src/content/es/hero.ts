import type { HeroContent } from '@/types/content';

// TODO(fabio): rewrite the headline and description in your own voice
export const hero = {
  eyebrow: 'Ingeniero Full Stack Senior · Enfoque en frontend',
  headlineLines: ['Interfaces rápidas,', 'y los sistemas', 'detrás de ellas.'],
  description:
    'Soy ingeniero full stack enfocado en frontend, en São Paulo. En los últimos cinco años construí aplicaciones React y Next.js en Serasa Experian y Stefanini: design systems, e-commerce y el trabajo de renderizado que mantiene ambos rápidos.',
  meta: [
    { label: 'Ubicación', value: 'São Paulo, Brasil' },
    { label: 'Actualmente', value: 'Stefanini Group' },
    { label: 'Enfoque', value: 'Rendimiento de frontend' },
  ],
} as const satisfies HeroContent;

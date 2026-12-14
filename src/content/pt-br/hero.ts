import type { HeroContent } from '@/types/content';
export const hero = {
  eyebrow: 'Engenheiro Full Stack Sênior · Foco em frontend',
  headlinePrefix: 'Fabio Matsumoto — Engenheiro Full Stack Sênior em São Paulo',
  headlineLines: ['Interfaces rápidas,', 'e os sistemas', 'por trás delas.'],
  description:
    'Sou engenheiro full stack com foco em frontend, em São Paulo. Nos últimos cinco anos construí aplicações React e Next.js na Serasa Experian e na Stefanini: design systems, e-commerce e o trabalho de renderização que mantém os dois rápidos.',
  meta: [
    { label: 'Local', value: 'São Paulo, Brasil' },
    { label: 'Atualmente', value: 'Stefanini Group' },
    { label: 'Foco', value: 'Performance de frontend' },
  ],
} as const satisfies HeroContent;

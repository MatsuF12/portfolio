import type { PerformanceContent } from '@/types/content';
import type { PerformanceArea } from '@/types/performance';

const areas = [
  {
    id: 'rendering',
    title: 'Renderização e arquitetura de frontend',
    items: [
      'React',
      'Next.js',
      'Server Components',
      'SSR, SSG e ISR',
      'Performance de renderização',
      'Gerenciamento de estado',
      'Arquitetura de componentes',
    ],
  },
  {
    id: 'optimization',
    title: 'Otimização de performance',
    items: [
      'Core Web Vitals',
      'LCP, INP e CLS',
      'Code splitting',
      'Imports dinâmicos',
      'Lazy loading',
      'Otimização de bundle',
      'Otimização de imagens',
      'Cache',
      'Performance em runtime',
    ],
  },
  {
    id: 'quality',
    title: 'Qualidade de produto',
    items: [
      'Acessibilidade',
      'SEO',
      'Design responsivo',
      'Observabilidade',
      'Analytics',
      'Experiência do usuário',
    ],
  },
] as const satisfies readonly PerformanceArea[];

const intro = {
  heading: 'Performance é uma decisão de produto.',
  body: 'A performance é definida cedo, pela estratégia de renderização, pela arquitetura e pela forma como os arquivos chegam ao navegador. Não é algo que se encaixa depois que o produto vai ao ar.',
} as const;

const pipeline = [
  {
    stage: 'Build',
    detail: 'Esta página é pré-renderizada em HTML estático.',
  },
  {
    stage: 'Primeira pintura',
    detail:
      'O título é texto renderizado no servidor, então aparece sem esperar pelo JavaScript.',
  },
  {
    stage: 'Movimento',
    detail: 'A entrada e a esteira de logos são animações CSS em transforms.',
  },
  {
    stage: 'Ocioso',
    detail:
      'Algumas ilhas client pequenas hidratam, como a lupa de estrutura e as métricas abaixo.',
  },
  {
    stage: 'Rolagem',
    detail:
      'Os efeitos ligados à rolagem usam timelines nativas de CSS, com uma versão estática de reserva.',
  },
] as const;

export const performance = {
  intro,
  pipeline,
  areas,
} as const satisfies PerformanceContent;

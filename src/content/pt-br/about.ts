import type { AboutContent } from '@/types/content';
export const about = {
  heading: 'Oi, eu sou o Fabio Matsumoto 👋',
  paragraphs: [
    'A maior parte do meu trabalho é arquitetura de frontend com React e Next.js: estrutura de componentes, escolhas de renderização e interfaces que continuam rápidas conforme o produto cresce.',
    'Na Serasa Experian fui líder técnico de um Design System usado por times internos. Escrevi ADRs e post-mortems e trabalhei com stakeholders nas metas anuais.',
    'No lado full stack, construo APIs em Node.js, faço deploy na AWS e uso Datadog para observabilidade. Isso me ajuda a acompanhar uma funcionalidade da interface até a infraestrutura.',
  ],
  highlights: [
    'Eng. de frontend',
    'Otimização de performance',
    'Eng. Full stack',
    'Arquitetura de software',
    'Liderança técnica',
  ],
} as const satisfies AboutContent;

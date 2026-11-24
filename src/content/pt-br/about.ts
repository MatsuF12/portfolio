import type { AboutContent } from '@/types/content';

// TODO(fabio): rewrite in your own voice
export const about = {
  heading: 'Oi, eu sou o Fabio Matsumoto 👋',
  paragraphs: [
    'A maior parte do meu trabalho é arquitetura de frontend com React e Next.js: estrutura de componentes, escolhas de renderização e interfaces que continuam rápidas conforme o produto cresce.',
    'Na Serasa Experian fui líder técnico de um Design System usado por times internos. Escrevi ADRs e post-mortems e trabalhei com stakeholders nas metas anuais.',
    'No lado full stack, construo APIs em Node.js, faço deploy na AWS e uso Datadog para observabilidade. Isso me ajuda a acompanhar uma funcionalidade da interface até a infraestrutura.',
  ],
  highlights: [
    'Engenharia de frontend',
    'Otimização de performance',
    'Arquitetura de software',
    'Experiência full stack',
    'Liderança técnica',
  ],
} as const satisfies AboutContent;

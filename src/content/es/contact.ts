import type { ContactContent } from '@/types/content';

// TODO(fabio): rewrite in your own voice
export const contact = {
  headingLines: ['¿Tu frontend', 'puede ser más rápido?'],
  body: 'Estoy abierto a puestos senior de frontend y full stack. El correo es la forma más rápida de contactarme.',
  prompts: {
    afterPerformance:
      '¿Quieres ese mismo cuidado con el renderizado en tu producto?',
    afterWork: '¿Un puesto donde este tipo de trabajo importa? Hablemos.',
  },
} as const satisfies ContactContent;

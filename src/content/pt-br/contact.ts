import type { ContactContent } from '@/types/content';
export const contact = {
  headingLines: ['Sua aplicação', 'precisa ser mais rápido e confiável?'],
  body: 'Estou aberto a vagas sênior de frontend e full stack. E-mail é o jeito mais rápido de falar comigo.',
  prompts: {
    afterPerformance:
      'Quer esse mesmo cuidado com renderização no seu produto?',
    afterWork:
      'Uma vaga em que esse tipo de trabalho importa? Vamos conversar.',
  },
} as const satisfies ContactContent;

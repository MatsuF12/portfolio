import type { UiStrings } from '@/types/ui';

export const ui = {
  skipToContent: 'Pular para o conteúdo',
  primaryNav: 'Principal',
  language: 'Idioma',
  getInTouch: 'Fale comigo',
  menu: 'Menu',
  close: 'Fechar',
  backToTop: 'Voltar ao topo',
  nav: {
    about: 'Sobre',
    performance: 'Performance',
    experience: 'Experiência',
    work: 'Projetos',
    stack: 'Stack',
    contact: 'Contato',
  },
  hero: {
    scroll: 'Rolar',
    showStructure: 'Mostrar estrutura',
    hideStructure: 'Ocultar estrutura',
  },
  companies: {
    heading: 'Empresas com que trabalhei',
    pauseLabel: 'Pausar a animação dos logos das empresas',
    pause: 'Pausar',
    play: 'Reproduzir',
  },
  about: { portrait: 'Retrato em breve' },
  performance: {
    pipelineHeading: 'Como esta página chega à sua tela',
    labCaption: 'Lighthouse, desktop, build de produção local',
    liveCaption: 'Medido no seu navegador, nesta visita',
    measuring: 'medindo',
    interact: 'clique ou digite',
    scores: {
      performance: 'Performance',
      accessibility: 'Acessibilidade',
      'best-practices': 'Boas práticas',
      seo: 'SEO',
    },
    ratings: {
      good: 'Excelente',
      'needs-improvement': 'Precisa melhorar',
      poor: 'Ruim',
    },
  },
  experience: { title: 'Experiência', previously: 'Anteriormente' },
  work: {
    title: 'Projetos selecionados',
    intro:
      'Três problemas em que trabalhei para empregadores. Nomes de clientes e detalhes internos ficaram de fora de propósito.',
    challenge: 'Desafio',
    approach: 'Abordagem',
    contributions: 'Minhas contribuições',
    diagramNote: 'Diagrama ilustrativo, não é uma captura do produto.',
  },
  stack: { title: 'Stack' },
  links: {
    email: 'E-mail',
    linkedin: 'LinkedIn',
    github: 'GitHub',
    resume: 'Currículo',
    resumeDisplay: 'Currículo (PDF, em inglês)',
  },
} as const satisfies UiStrings;

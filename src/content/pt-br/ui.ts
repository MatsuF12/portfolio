import type { UiStrings } from '@/types/ui';

export const ui = {
  skipToContent: 'Pular para o conteúdo',
  primaryNav: 'Principal',
  language: 'Idioma',
  getInTouch: 'Fale comigo',
  menu: 'Menu',
  close: 'Fechar',
  backToTop: 'Voltar ao topo',
  opensInNewTab: '(abre em nova aba)',
  emailCopyAction: 'Copiar endereço de email',
  emailCopied: 'Email copiado',
  footerLocalTime: 'Meu horário local',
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
    heading: 'Empresas que trabalhei',
    pauseLabel: 'Pausar a animação dos logos das empresas',
    pause: 'Pausar',
    play: 'Reproduzir',
  },
  performance: {
    pipelineHeading: 'Como esta página chega à sua tela',
    labCaption: 'Lighthouse, desktop, build de produção',
    liveCaption: 'Medido no seu navegador, nesta visita em tempo real',
    measuring: 'medindo',
    measureAgain: 'Pressione F5 para medir de novo',
    interact: 'clique ou digite',
    metricsInvite:
      'Alguma métrica ficou amarela ou vermelha? Me contate e veja quão rápido consigo corrigir.',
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
  experience: {
    title: 'Experiência',
    previously: 'Anteriormente',
    previewHint: 'Passe o mouse para revelar',
    previewSite: 'Captura do site',
    previewSectionHint:
      'Cada linha pode mostrar uma prévia do site da empresa. Passe o mouse na linha ou foque com o teclado para revelar a imagem.',
    previewImageAlt: 'Prévia da homepage da {company}',
  },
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

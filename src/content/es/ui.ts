import type { UiStrings } from '@/types/ui';

export const ui = {
  skipToContent: 'Saltar al contenido',
  primaryNav: 'Principal',
  language: 'Idioma',
  getInTouch: 'Hablemos',
  menu: 'Menú',
  close: 'Cerrar',
  backToTop: 'Volver arriba',
  opensInNewTab: '(abre en una pestaña nueva)',
  emailCopyAction: 'Copiar dirección de correo',
  emailCopied: 'Correo copiado',
  footerLocalTime: 'Mi hora local',
  nav: {
    about: 'Sobre mí',
    performance: 'Rendimiento',
    experience: 'Experiencia',
    work: 'Proyectos',
    stack: 'Stack',
    contact: 'Contacto',
  },
  hero: {
    scroll: 'Scroll',
    showStructure: 'Mostrar estructura',
    hideStructure: 'Ocultar estructura',
  },
  companies: {
    heading: 'Empresas con las que trabajé',
    pauseLabel: 'Pausar la animación de los logos de empresas',
    pause: 'Pausar',
    play: 'Reproducir',
  },
  performance: {
    pipelineHeading: 'Cómo llega esta página a tu pantalla',
    labCaption: 'Lighthouse, escritorio, build de producción',
    liveCaption: 'Medido en tu navegador, en esta visita en tiempo real',
    measuring: 'midiendo',
    measureAgain: 'Presiona F5 para medir de nuevo',
    interact: 'haz clic o escribe',
    metricsInvite:
      '¿Alguna métrica en amarillo o rojo? Escríbeme y verás qué tan rápido la corrijo.',
    scores: {
      performance: 'Rendimiento',
      accessibility: 'Accesibilidad',
      'best-practices': 'Buenas prácticas',
      seo: 'SEO',
    },
    ratings: {
      good: 'Excelente',
      'needs-improvement': 'Necesita mejorar',
      poor: 'Deficiente',
    },
  },
  experience: {
    title: 'Experiencia',
    previously: 'Anteriormente',
    previewHint: 'Pasa el cursor para revelar',
    previewSite: 'Captura del sitio',
    previewSectionHint:
      'Cada fila puede mostrar una vista previa del sitio de la empresa. Pasa el cursor sobre la fila o enfócala con el teclado para revelar la imagen.',
    previewImageAlt: 'Vista previa de la homepage de {company}',
  },
  work: {
    title: 'Proyectos seleccionados',
    intro:
      'Tres problemas en los que trabajé para empleadores. Los nombres de clientes y los detalles internos quedaron fuera a propósito.',
    challenge: 'Desafío',
    approach: 'Enfoque',
    contributions: 'Mis contribuciones',
    diagramNote: 'Diagrama ilustrativo, no es una captura del producto.',
  },
  stack: { title: 'Stack' },
  links: {
    email: 'Correo',
    linkedin: 'LinkedIn',
    github: 'GitHub',
    resume: 'Currículum',
    resumeDisplay: 'Currículum (PDF, en inglés)',
  },
} as const satisfies UiStrings;

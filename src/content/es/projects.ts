import type { Project } from '@/types/project';

export const projects = [
  {
    slug: 'ecommerce-platform',
    title: 'Plataforma unificada de e-commerce',
    companyId: 'stefanini',
    overview:
      'Aplicaciones de frontend para un motor de e-commerce en monorepo, con los tokens del Design System compartidos entre las pantallas del cliente y las internas.',
    challenge:
      'La plataforma necesitaba una interfaz consistente, un checkout accesible y entregas confiables en landing pages, dashboards y flujos de pago.',
    approach:
      'Next.js y React con Material UI, Storybook y TailwindCSS, junto con servicios en Node.js y una capa de pruebas estructurada en CI.',
    contributions: [
      'Construí flujos de usuario, de las landing pages al checkout',
      'Reutilicé los tokens del Design System en todo el monorepo',
      'Integré el checkout con un hub de pagos',
      'Establecí cobertura con Jest y Playwright en CI',
    ],
    stack: [
      'Next.js',
      'React',
      'TypeScript',
      'Node.js',
      'Material UI',
      'Storybook',
      'TailwindCSS',
      'Jest',
      'Playwright',
    ],
    layers: [
      {
        label: 'Aplicaciones',
        nodes: ['Landing pages', 'Back-office', 'Checkout'],
      },
      {
        label: 'Paquetes compartidos',
        nodes: ['Design tokens', 'Componentes de UI'],
      },
      { label: 'Servicios', nodes: ['APIs Node.js', 'Hub de pagos'] },
    ],
  },
  {
    slug: 'design-system',
    title: 'Design system',
    companyId: 'serasa-experian',
    overview:
      'Design System interno, dirigido por mí como líder técnico y adoptado por los equipos de producto para componentes y documentación compartidos.',
    challenge:
      'Los equipos necesitaban patrones de interfaz consistentes y accesibles, sin duplicar el trabajo de componentes entre aplicaciones.',
    approach:
      'Componentes React y Next.js en Storybook, estándares de accesibilidad y decisiones registradas en ADRs.',
    contributions: [
      'Dirigí la línea técnica del Design System',
      'Trabajé con stakeholders en la estrategia anual',
      'Entregué componentes React accesibles para reutilizar',
      'Mantuve la cultura de documentación con ADRs',
    ],
    stack: [
      'React',
      'Next.js',
      'TypeScript',
      'Storybook',
      'AWS',
      'TailwindCSS',
      'Radix',
      'MUI',
    ],
    layers: [
      { label: 'Consumidores', nodes: ['Equipos internos de producto'] },
      {
        label: 'Design system',
        nodes: ['Tokens', 'Componentes', 'Docs en Storybook'],
      },
      { label: 'Fundamentos', nodes: ['Accesibilidad WCAG', 'ADRs'] },
    ],
  },
  {
    slug: 'content-editor',
    title: 'Editor de contenido tipo CMS headless',
    // TODO(fabio): confirm company and scope of this project; the CV only documents Builder.io work at Serasa Experian
    overview:
      'Un editor visual de contenido donde los editores arman páginas con módulos reutilizables, con una consistencia de interfaz estricta.',
    challenge:
      'Los equipos de contenido necesitaban layouts flexibles, mientras ingeniería mantenía el estado predecible y los componentes alineados con el Design System.',
    approach:
      'Interfaces en React con estado local complejo, límites claros entre módulos y patrones compartidos con el resto del frontend.',
    contributions: [
      'Construí módulos visuales reutilizables para componer páginas',
      'Gestioné estado complejo de interfaz entre las áreas del editor',
      'Mantuve los componentes del editor consistentes con el resto de la interfaz',
    ],
    stack: ['React', 'Next.js', 'TypeScript'],
    layers: [
      {
        label: 'Editor',
        nodes: ['Canvas', 'Biblioteca de módulos', 'Panel de propiedades'],
      },
      { label: 'Estado', nodes: ['Árbol de la página', 'Selección'] },
      { label: 'Salida', nodes: ['Página renderizada'] },
    ],
  },
] as const satisfies readonly Project[];

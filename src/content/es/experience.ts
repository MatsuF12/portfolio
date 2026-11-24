import type { ExperienceEntry } from '@/types/experience';

export const experience = [
  {
    companyId: 'stefanini',
    roles: ['Sr. Full-stack Engineer'],
    period: 'Desde 2025',
    location: 'Remoto',
    focus: [
      'Aplicaciones de e-commerce en monorepo Next.js',
      'Tokens del Design System entre aplicaciones',
      'Flujos de checkout integrados con el hub de pagos',
      'Pruebas de frontend con Jest y Playwright',
    ],
  },
  {
    companyId: 'alume',
    roles: ['Full-stack Engineer'],
    period: '2025',
    location: 'Remoto, medio tiempo',
    focus: [
      'Funcionalidades de frontend para una plataforma contable',
      'Aplicaciones para clientes y back-office interno',
      'Soluciones asistidas por IA con el equipo de producto',
    ],
  },
  {
    companyId: 'serasa-experian',
    roles: [
      'Tech Lead, Front-end Engineer',
      'Software Development Analyst II',
      'Software Development Analyst',
    ],
    period: '2022 a 2025',
    location: 'Remoto',
    focus: [
      'Liderazgo técnico del Design System interno',
      'Páginas en CMS headless con Builder.io',
      'Arquitectura de frontend escalable con Next.js',
      'ADRs y cultura de documentación',
    ],
  },
  {
    companyId: 'james-tip',
    roles: ['Frontend Software Developer'],
    period: '2022',
    location: 'Porto Alegre, RS',
    focus: [
      'Aplicación web del área autenticada',
      'Migración de monolito a micro-frontend',
      'Integración de APIs REST con React',
      'Funcionalidades de inventario y logística',
    ],
  },
  {
    companyId: 'workana',
    roles: ['Freelance Front-end Developer'],
    period: '2021',
    focus: [
      'Corrección de bugs e implementación de funcionalidades',
      'Desarrollo web con React y React Native',
      'Bases de datos con MongoDB y PostgreSQL',
    ],
  },
] as const satisfies readonly ExperienceEntry[];

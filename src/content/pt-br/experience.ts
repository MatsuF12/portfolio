import type { ExperienceEntry } from '@/types/experience';

export const experience = [
  {
    companyId: 'stefanini',
    roles: ['Sr. Full-stack Engineer'],
    period: 'Desde 2025',
    location: 'Remoto',
    focus: [
      'Aplicações de e-commerce em monorepo Next.js',
      'Tokens do Design System entre aplicações',
      'Fluxos de checkout integrados ao hub de pagamentos',
      'Testes de frontend com Jest e Playwright',
    ],
  },
  {
    companyId: 'alume',
    roles: ['Full-stack Engineer'],
    period: '2025',
    location: 'Remoto, meio período',
    focus: [
      'Funcionalidades de frontend para plataforma contábil',
      'Aplicações para clientes e back-office interno',
      'Soluções assistidas por IA com o time de produto',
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
      'Liderança técnica do Design System interno',
      'Páginas em CMS headless com Builder.io',
      'Arquitetura de frontend escalável com Next.js',
      'ADRs e cultura de documentação',
    ],
  },
  {
    companyId: 'james-tip',
    roles: ['Frontend Software Developer'],
    period: '2022',
    location: 'Porto Alegre, RS',
    focus: [
      'Aplicação web da área logada',
      'Migração de monolito para micro-frontend',
      'Integração de APIs REST com React',
      'Funcionalidades de estoque e logística',
    ],
  },
  {
    companyId: 'workana',
    roles: ['Freelance Front-end Developer'],
    period: '2021',
    focus: [
      'Correção de bugs e implementação de funcionalidades',
      'Desenvolvimento web com React e React Native',
      'Banco de dados com MongoDB e PostgreSQL',
    ],
  },
] as const satisfies readonly ExperienceEntry[];

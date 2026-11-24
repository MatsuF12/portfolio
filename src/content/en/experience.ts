import type { ExperienceEntry } from '@/types/experience';

export const experience = [
  {
    companyId: 'stefanini',
    roles: ['Sr. Full-stack Engineer'],
    period: '2025 to now',
    location: 'Remote',
    focus: [
      'E-commerce apps with Next.js monorepo',
      'Design System tokens across applications',
      'Checkout flows integrated with payment hub',
      'Front-end testing with Jest and Playwright',
    ],
  },
  {
    companyId: 'alume',
    roles: ['Full-stack Engineer'],
    period: '2025',
    location: 'Remote, part-time',
    focus: [
      'Front-end features for accounting platform',
      'Customer-facing apps and internal back-office',
      'AI-assisted solutions with product team',
    ],
  },
  {
    companyId: 'serasa-experian',
    roles: [
      'Tech Lead, Front-end Engineer',
      'Software Development Analyst II',
      'Software Development Analyst',
    ],
    period: '2022 to 2025',
    location: 'Remote',
    focus: [
      'Technical lead for internal Design System',
      'Headless CMS pages with Builder.io',
      'Scalable front-end architecture with Next.js',
      'ADRs and documentation culture',
    ],
  },
  {
    companyId: 'james-tip',
    roles: ['Frontend Software Developer'],
    period: '2022',
    location: 'Porto Alegre, RS',
    focus: [
      'Logged-in area web application',
      'Migration from monolith to micro-frontend',
      'REST API integration with React',
      'Inventory and logistics features',
    ],
  },
  {
    companyId: 'workana',
    roles: ['Freelance Front-end Developer'],
    period: '2021',
    focus: [
      'Bug fixes and feature implementation',
      'React and React Native web development',
      'Database work with MongoDB and PostgreSQL',
    ],
  },
] as const satisfies readonly ExperienceEntry[];

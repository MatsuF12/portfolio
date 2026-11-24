import type { Project } from '@/types/project';

export const projects = [
  {
    slug: 'ecommerce-platform',
    title: 'Unified e-commerce platform',
    companyId: 'stefanini',
    overview:
      'Front-end applications for an e-commerce engine built in a monorepo, sharing Design System tokens across customer and internal surfaces.',
    challenge:
      'The platform needed consistent UI, accessible checkout, and reliable releases across landing pages, dashboards, and payment flows.',
    approach:
      'Next.js and React with Material UI, Storybook, and TailwindCSS, paired with Node.js services and a structured testing layer in CI.',
    contributions: [
      'Built user-facing flows from landing pages to checkout',
      'Reused Design System tokens across the monorepo',
      'Integrated checkout with a payment hub',
      'Established Jest and Playwright coverage in CI',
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
      { label: 'Apps', nodes: ['Landing pages', 'Back-office', 'Checkout'] },
      { label: 'Shared packages', nodes: ['Design tokens', 'UI components'] },
      { label: 'Services', nodes: ['Node.js APIs', 'Payment hub'] },
    ],
  },
  {
    slug: 'design-system',
    title: 'Design system',
    companyId: 'serasa-experian',
    overview:
      'Internal Design System led as technical lead, adopted by product teams for shared components and documentation.',
    challenge:
      'Teams needed consistent, accessible UI patterns without duplicating component work across applications.',
    approach:
      'React and Next.js components in Storybook, accessibility standards, and written decisions through ADRs.',
    contributions: [
      'Led technical direction of the Design System',
      'Collaborated with stakeholders on yearly strategy',
      'Shipped accessible React components for reuse',
      'Maintained documentation culture with ADRs',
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
      { label: 'Consumers', nodes: ['Internal product teams'] },
      {
        label: 'Design system',
        nodes: ['Tokens', 'Components', 'Storybook docs'],
      },
      { label: 'Foundations', nodes: ['WCAG accessibility', 'ADRs'] },
    ],
  },
  {
    slug: 'content-editor',
    title: 'Headless CMS-like editor',
    // TODO(fabio): confirm company and scope of this project; the CV only documents Builder.io work at Serasa Experian
    overview:
      'A visual content editor where editors assemble pages from reusable modules with strict UI consistency.',
    challenge:
      'Content teams needed flexible layouts while engineering kept state predictable and components aligned with the Design System.',
    approach:
      'React interfaces with complex local state, module boundaries, and patterns shared with the broader front-end stack.',
    contributions: [
      'Built reusable visual modules for page composition',
      'Managed complex UI state across editor surfaces',
      'Kept editor components consistent with the rest of the UI',
    ],
    stack: ['React', 'Next.js', 'TypeScript'],
    layers: [
      {
        label: 'Editor',
        nodes: ['Canvas', 'Module library', 'Properties panel'],
      },
      { label: 'State', nodes: ['Page tree', 'Selection'] },
      { label: 'Output', nodes: ['Rendered page'] },
    ],
  },
] as const satisfies readonly Project[];

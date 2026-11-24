import type { PerformanceContent } from '@/types/content';
import type { PerformanceArea } from '@/types/performance';

const areas = [
  {
    id: 'rendering',
    title: 'Rendering and frontend architecture',
    items: [
      'React',
      'Next.js',
      'Server Components',
      'SSR, SSG and ISR',
      'Rendering performance',
      'State management',
      'Component architecture',
    ],
  },
  {
    id: 'optimization',
    title: 'Performance optimization',
    items: [
      'Core Web Vitals',
      'LCP, INP and CLS',
      'Code splitting',
      'Dynamic imports',
      'Lazy loading',
      'Bundle optimization',
      'Image optimization',
      'Caching',
      'Runtime performance',
    ],
  },
  {
    id: 'quality',
    title: 'Product quality',
    items: [
      'Accessibility',
      'SEO',
      'Responsive design',
      'Observability',
      'Analytics',
      'User experience',
    ],
  },
] as const satisfies readonly PerformanceArea[];

const intro = {
  heading: 'Performance is a product decision.',
  body: 'Performance is chosen early through rendering strategy, architecture, and how assets reach the browser. It is not something you bolt on after the product ships.',
} as const;

const pipeline = [
  {
    stage: 'Build',
    detail: 'This page is prerendered to static HTML.',
  },
  {
    stage: 'First paint',
    detail:
      'The headline is server-rendered text, so it paints without waiting for JavaScript.',
  },
  {
    stage: 'Motion',
    detail: 'The entrance and the logo belt are CSS animations on transforms.',
  },
  {
    stage: 'Idle',
    detail:
      'A few small client islands hydrate, such as the structure lens and the metrics below.',
  },
  {
    stage: 'Scroll',
    detail:
      'Scroll-linked effects use native CSS timelines, with a static fallback.',
  },
] as const;

export const performance = {
  intro,
  pipeline,
  areas,
} as const satisfies PerformanceContent;

import type { PerformanceContent } from '@/types/content';
import type { PerformanceArea } from '@/types/performance';

const areas = [
  {
    id: 'rendering',
    title: 'Renderizado y arquitectura de frontend',
    items: [
      'React',
      'Next.js',
      'Server Components',
      'SSR, SSG e ISR',
      'Rendimiento de renderizado',
      'Gestión de estado',
      'Arquitectura de componentes',
    ],
  },
  {
    id: 'optimization',
    title: 'Optimización de rendimiento',
    items: [
      'Core Web Vitals',
      'LCP, INP y CLS',
      'Code splitting',
      'Imports dinámicos',
      'Lazy loading',
      'Optimización de bundle',
      'Optimización de imágenes',
      'Caché',
      'Rendimiento en runtime',
    ],
  },
  {
    id: 'quality',
    title: 'Calidad de producto',
    items: [
      'Accesibilidad',
      'SEO',
      'Diseño responsivo',
      'Observabilidad',
      'Analítica',
      'Experiencia de usuario',
    ],
  },
] as const satisfies readonly PerformanceArea[];

const intro = {
  heading: 'El rendimiento es una decisión de producto.',
  body: 'El rendimiento se define temprano, con la estrategia de renderizado, la arquitectura y la forma en que los archivos llegan al navegador. No es algo que se agrega después de lanzar el producto.',
} as const;

const pipeline = [
  {
    stage: 'Build',
    detail: 'Esta página se prerrenderiza como HTML estático.',
  },
  {
    stage: 'Primer pintado',
    detail:
      'El titular es texto renderizado en el servidor, así que aparece sin esperar a JavaScript.',
  },
  {
    stage: 'Movimiento',
    detail:
      'La entrada y la cinta de logos son animaciones CSS sobre transforms.',
  },
  {
    stage: 'Inactividad',
    detail:
      'Se hidratan unas pocas islas de cliente pequeñas, como la lupa de estructura y las métricas de abajo.',
  },
  {
    stage: 'Scroll',
    detail:
      'Los efectos ligados al scroll usan timelines nativas de CSS, con una versión estática de respaldo.',
  },
] as const;

export const performance = {
  intro,
  pipeline,
  areas,
} as const satisfies PerformanceContent;

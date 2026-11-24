import type { AboutContent } from '@/types/content';

// TODO(fabio): rewrite in your own voice
export const about = {
  heading: '¡Hola! Soy Fabio Matsumoto 👋',
  paragraphs: [
    'La mayor parte de mi trabajo es arquitectura de frontend con React y Next.js: estructura de componentes, decisiones de renderizado e interfaces que siguen siendo rápidas a medida que el producto crece.',
    'En Serasa Experian fui líder técnico de un Design System usado por equipos internos. Escribí ADRs y post-mortems y trabajé con stakeholders en las metas anuales.',
    'En el lado full stack, construyo APIs en Node.js, despliego en AWS y uso Datadog para observabilidad. Eso me ayuda a seguir una funcionalidad desde la interfaz hasta la infraestructura.',
  ],
  highlights: [
    'Ingeniería de frontend',
    'Optimización de rendimiento',
    'Arquitectura de software',
    'Experiencia full stack',
    'Liderazgo técnico',
  ],
} as const satisfies AboutContent;

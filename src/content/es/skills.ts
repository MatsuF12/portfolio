import type { SkillsContent } from '@/types/skills';

export const skills: SkillsContent = {
  meta: {
    title: 'Fabio Matsumoto — Skills | explanation-in-video',
    description:
      'Skills de Fabio Matsumoto: explanation-in-video convierte cualquier concepto, código, documento o historia de Jira en un video explicativo animado y narrado de ~2–4 min. Edge TTS gratis, Remotion, open source.',
    keywords: [
      'Fabio Matsumoto',
      'Skills',
      'explanation-in-video',
      'AI skills',
      'Cursor skill',
      'Claude Code skill',
      'Video explicativo',
      'Remotion',
      'Edge TTS',
    ],
    location: 'São Paulo, Brazil',
    ogImageAlt: 'Fabio Matsumoto (Matsu) — Skills: explanation-in-video',
  },
  eyebrow: 'Skills',
  heading: 'Skills que creo y comparto.',
  intro:
    'Una skill por ahora, hecha en abierto: explanation-in-video convierte cualquier concepto, código, documento o historia de Jira en un video explicativo corto, animado y narrado. Gratis, licencia MIT.',
  featuresHeading: 'Qué hace',
  stepsHeading: 'Cómo funciona',
  installHeading: 'Instálala',
  installCursorLabel: 'Cursor',
  installClaudeLabel: 'Claude Code',
  installNote:
    'O pídele a tu agente: “Clona https://github.com/MatsuF12/skill-explanation-in-video e instala la skill explanation-in-video siguiendo el AGENTS.md.”',
  viewOnGithub: 'Ver en GitHub',
  basedOnLabel: 'Basada en',
  copyLabel: 'Copiar',
  copiedLabel: 'Copiado',
  note: 'Primera skill — vienen más.',
  skills: [
    {
      name: 'explanation-in-video',
      tagline: 'Cualquier concepto, explicado en video en minutos.',
      description:
        'Una skill plug-and-play para Cursor y Claude Code que convierte cualquier concepto, código, documento o historia de Jira en un video explicativo animado y narrado de ~2–4 min (1080p, narración en pt-BR).',
      repoUrl: 'https://github.com/MatsuF12/skill-explanation-in-video',
      features: [
        {
          title: 'Narración neuronal gratis',
          detail:
            'Voces Edge TTS en pt-BR sin clave de API. Kokoro funciona offline; ElevenLabs es opcional.',
        },
        {
          title: 'Sincronizada segundo a segundo',
          detail:
            'Animación en Remotion guiada por los tiempos de palabra de faster-whisper, así los diagramas, flechas y contadores se disparan con la narración.',
        },
        {
          title: 'Banda sonora lo-fi de piano',
          detail:
            'Una pista lo-fi de piano generada que baja durante la narración y sube en los silencios.',
        },
        {
          title: 'Subtítulos + página theater',
          detail:
            'Subtítulos integrados en el MP4 y un video.html interactivo con capítulos, conceptos y quiz.',
        },
        {
          title: 'Instalación plug-and-play',
          detail:
            'Un script la instala en Cursor o en Claude Code. Solo necesitas Python 3.10+, Node.js 18+ y ffmpeg.',
        },
      ],
      steps: [
        {
          title: 'Dale una fuente',
          detail:
            'Un concepto, un archivo de código, un documento, un enlace o una historia de Jira.',
        },
        {
          title: 'Guion + narración',
          detail: 'Un guion humanizado y luego narración neuronal en pt-BR.',
        },
        {
          title: 'Animación sincronizada',
          detail: 'Escenas, diagramas y contadores al ritmo de cada palabra.',
        },
        {
          title: 'Video + página theater',
          detail:
            'Un MP4 de ~2–4 min y una página interactiva con capítulos y quiz.',
        },
      ],
      installCursor:
        'git clone https://github.com/MatsuF12/skill-explanation-in-video.git\ncd skill-explanation-in-video\nscripts/install-cursor.sh',
      installClaude:
        'git clone https://github.com/MatsuF12/skill-explanation-in-video.git\ncd skill-explanation-in-video\nscripts/install.sh',
      basedOnName: 'ganeko-skills de Yudi Ganeko (MIT)',
      basedOnUrl: 'https://github.com/YudiG12/ganeko-skills',
    },
  ],
};

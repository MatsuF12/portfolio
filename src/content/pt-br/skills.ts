import type { SkillsContent } from '@/types/skills';

export const skills: SkillsContent = {
  meta: {
    title: 'Fabio Matsumoto — Skills | explanation-in-video',
    description:
      'Skills de Fabio Matsumoto: explanation-in-video transforma qualquer conceito, código, doc ou história do Jira em um vídeo explicativo animado e narrado de ~2–4 min. Edge TTS gratuito, Remotion, open source.',
    keywords: [
      'Fabio Matsumoto',
      'Skills',
      'explanation-in-video',
      'AI skills',
      'Cursor skill',
      'Claude Code skill',
      'Vídeo explicativo',
      'Remotion',
      'Edge TTS',
    ],
    location: 'São Paulo, Brazil',
    ogImageAlt: 'Fabio Matsumoto (Matsu) — Skills: explanation-in-video',
  },
  eyebrow: 'Skills',
  heading: 'Skills que eu crio e compartilho.',
  intro:
    'Uma skill por enquanto, feita em aberto: explanation-in-video transforma qualquer conceito, código, doc ou história do Jira em um vídeo explicativo curto, animado e narrado. Gratuita, licença MIT.',
  featuresHeading: 'O que ela faz',
  stepsHeading: 'Como funciona',
  installHeading: 'Instale',
  installCursorLabel: 'Cursor',
  installClaudeLabel: 'Claude Code',
  installNote:
    'Ou peça ao seu agente: “Clone https://github.com/MatsuF12/skill-explanation-in-video e instale a skill explanation-in-video seguindo o AGENTS.md.”',
  viewOnGithub: 'Ver no GitHub',
  basedOnLabel: 'Baseada em',
  copyLabel: 'Copiar',
  copiedLabel: 'Copiado',
  note: 'Primeira skill — vem mais por aí.',
  skills: [
    {
      name: 'explanation-in-video',
      tagline: 'Qualquer conceito, explicado em vídeo em minutos.',
      description:
        'Uma skill plug-and-play para Cursor e Claude Code que transforma qualquer conceito, código, doc ou história do Jira em um vídeo explicativo animado e narrado de ~2–4 min (1080p, narração em pt-BR).',
      repoUrl: 'https://github.com/MatsuF12/skill-explanation-in-video',
      features: [
        {
          title: 'Narração neural gratuita',
          detail:
            'Vozes Edge TTS em pt-BR sem chave de API. Kokoro roda offline; ElevenLabs é opcional.',
        },
        {
          title: 'Sincronizada segundo a segundo',
          detail:
            'Animação em Remotion guiada pelos tempos de palavra do faster-whisper, então diagramas, setas e contadores disparam junto com a narração.',
        },
        {
          title: 'Trilha lo-fi de piano',
          detail:
            'Uma trilha lo-fi de piano gerada que baixa durante a narração e sobe nos intervalos.',
        },
        {
          title: 'Legendas + página theater',
          detail:
            'Legendas embutidas no MP4 e um video.html interativo com capítulos, conceitos e quiz.',
        },
        {
          title: 'Instalação plug-and-play',
          detail:
            'Um script instala no Cursor ou no Claude Code. Só precisa de Python 3.10+, Node.js 18+ e ffmpeg.',
        },
      ],
      steps: [
        {
          title: 'Dê uma fonte',
          detail:
            'Um conceito, um arquivo de código, um doc, um link ou uma história do Jira.',
        },
        {
          title: 'Roteiro + narração',
          detail: 'Um roteiro humanizado e depois narração neural em pt-BR.',
        },
        {
          title: 'Animação sincronizada',
          detail: 'Cenas, diagramas e contadores no tempo de cada palavra.',
        },
        {
          title: 'Vídeo + página theater',
          detail:
            'Um MP4 de ~2–4 min e uma página interativa com capítulos e quiz.',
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

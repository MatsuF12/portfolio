import type { SkillsContent } from '@/types/skills';

export const skills: SkillsContent = {
  meta: {
    title: 'Fabio Matsumoto — Skills | explanation-in-video',
    description:
      'Skills by Fabio Matsumoto: explanation-in-video turns any concept, code, doc or Jira story into a ~2–4 min narrated animated explainer video. Free Edge TTS, Remotion, open source.',
    keywords: [
      'Fabio Matsumoto',
      'Skills',
      'explanation-in-video',
      'AI skills',
      'Cursor skill',
      'Claude Code skill',
      'Explainer video',
      'Remotion',
      'Edge TTS',
    ],
    location: 'São Paulo, Brazil',
    ogImageAlt: 'Fabio Matsumoto (Matsu) — Skills: explanation-in-video',
  },
  eyebrow: 'Skills',
  heading: 'Skills I build and share.',
  intro:
    'One skill so far, built in the open: explanation-in-video turns any concept, code, doc or Jira story into a short narrated animated video. Free to use, MIT licensed.',
  featuresHeading: 'What it does',
  stepsHeading: 'How it works',
  installHeading: 'Install it',
  installCursorLabel: 'Cursor',
  installClaudeLabel: 'Claude Code',
  installNote:
    'Or ask your agent: “Clone https://github.com/MatsuF12/skill-explanation-in-video and install the skill explanation-in-video following the AGENTS.md.”',
  viewOnGithub: 'View on GitHub',
  basedOnLabel: 'Based on',
  copyLabel: 'Copy',
  copiedLabel: 'Copied',
  note: 'First skill — more coming.',
  skills: [
    {
      name: 'explanation-in-video',
      tagline: 'Any concept, explained on video in minutes.',
      description:
        'A plug-and-play skill for Cursor and Claude Code that turns any concept, code, doc or Jira story into a ~2–4 min narrated animated explainer video (1080p, pt-BR narration).',
      repoUrl: 'https://github.com/MatsuF12/skill-explanation-in-video',
      features: [
        {
          title: 'Free neural narration',
          detail:
            'Edge TTS voices in pt-BR with no API key. Kokoro runs offline; ElevenLabs is optional.',
        },
        {
          title: 'Synced to the second',
          detail:
            'Remotion animation driven by faster-whisper word timings, so diagrams, arrows and counters fire with the narration.',
        },
        {
          title: 'Lo-fi piano soundtrack',
          detail:
            'A generated lo-fi piano track that ducks under the narration and rises in the gaps.',
        },
        {
          title: 'Captions + theater page',
          detail:
            'Burned-in captions on the MP4 and an interactive video.html with chapters, concepts and a quiz.',
        },
        {
          title: 'Plug-and-play install',
          detail:
            'One script installs it into Cursor or Claude Code. Python 3.10+, Node.js 18+ and ffmpeg are all it needs.',
        },
      ],
      steps: [
        {
          title: 'Give it a source',
          detail: 'A concept, a code file, a doc, a link, or a Jira story.',
        },
        {
          title: 'Script + narration',
          detail: 'A humanized script, then neural narration in pt-BR.',
        },
        {
          title: 'Synced animation',
          detail: 'Scenes, diagrams and counters timed to every word.',
        },
        {
          title: 'Video + theater page',
          detail:
            'A ~2–4 min MP4 and an interactive page with chapters and quiz.',
        },
      ],
      installCursor:
        'git clone https://github.com/MatsuF12/skill-explanation-in-video.git\ncd skill-explanation-in-video\nscripts/install-cursor.sh',
      installClaude:
        'git clone https://github.com/MatsuF12/skill-explanation-in-video.git\ncd skill-explanation-in-video\nscripts/install.sh',
      basedOnName: 'ganeko-skills by Yudi Ganeko (MIT)',
      basedOnUrl: 'https://github.com/YudiG12/ganeko-skills',
    },
  ],
};

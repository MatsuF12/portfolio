import type { UiStrings } from '@/types/ui';

export const ui = {
  skipToContent: 'Skip to content',
  primaryNav: 'Primary',
  language: 'Language',
  getInTouch: 'Get in touch',
  menu: 'Menu',
  close: 'Close',
  backToTop: 'Back to top',
  opensInNewTab: '(opens in new tab)',
  emailCopyAction: 'Copy email address',
  emailCopied: 'Email copied',
  footerLocalTime: 'My local time',
  nav: {
    about: 'About',
    performance: 'Performance',
    experience: 'Experience',
    work: 'Work',
    stack: 'Stack',
    skills: 'Skills',
    contact: 'Contact',
  },
  hero: {
    scroll: 'Scroll',
    showStructure: 'Show structure',
    hideStructure: 'Hide structure',
  },
  companies: {
    heading: "Companies I've worked with",
    pauseLabel: 'Pause the company logo animation',
    pause: 'Pause',
    play: 'Play',
  },
  performance: {
    pipelineHeading: 'How this page reaches your screen',
    labCaption: 'Lighthouse, desktop, production build',
    liveCaption: 'Measured in your browser, this visit in realtime',
    measuring: 'measuring',
    measureAgain: 'Press F5 to measure again',
    interact: 'click or type',
    metricsInvite:
      'See yellow or red scores? Get in touch and see how fast I can fix them.',
    scores: {
      performance: 'Performance',
      accessibility: 'Accessibility',
      'best-practices': 'Best practices',
      seo: 'SEO',
    },
    ratings: {
      good: 'Excellent',
      'needs-improvement': 'Needs improvement',
      poor: 'Poor',
    },
  },
  experience: {
    title: 'Experience',
    previously: 'Previously',
    previewHint: 'Hover to reveal',
    previewSite: 'Homepage capture',
    previewSectionHint:
      'Each row can show a homepage preview. Hover the row or focus it with the keyboard to reveal the image.',
    previewImageAlt: '{company} homepage preview',
  },
  work: {
    title: 'Selected work',
    intro:
      'Three projects, each with a different challenge. Approach, contributions, and results.',
    challenge: 'Challenge',
    approach: 'Approach',
    contributions: 'My contributions',
    diagramNote: 'Illustrative diagram, not a product screenshot.',
  },
  stack: { title: 'Stack' },
  links: {
    email: 'Email',
    linkedin: 'LinkedIn',
    github: 'GitHub',
    resume: 'Resume',
    resumeDisplay: 'Resume (PDF)',
  },
} as const satisfies UiStrings;

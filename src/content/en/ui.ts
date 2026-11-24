import type { UiStrings } from '@/types/ui';

export const ui = {
  skipToContent: 'Skip to content',
  primaryNav: 'Primary',
  language: 'Language',
  getInTouch: 'Get in touch',
  menu: 'Menu',
  close: 'Close',
  backToTop: 'Back to top',
  nav: {
    about: 'About',
    performance: 'Performance',
    experience: 'Experience',
    work: 'Work',
    stack: 'Stack',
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
  about: { portrait: 'Portrait coming soon' },
  performance: {
    pipelineHeading: 'How this page reaches your screen',
    labCaption: 'Lighthouse, desktop, local production build',
    liveCaption: 'Measured in your browser, this visit',
    measuring: 'measuring',
    interact: 'click or type',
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
  experience: { title: 'Experience', previously: 'Previously' },
  work: {
    title: 'Selected work',
    intro:
      'Three problems I worked on for employers. Client names and internal details are left out on purpose.',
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

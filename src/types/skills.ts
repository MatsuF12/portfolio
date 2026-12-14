import type { PageMeta } from '@/types/content';

export interface SkillFeature {
  readonly title: string;
  readonly detail: string;
}

export interface SkillStep {
  readonly title: string;
  readonly detail: string;
}

export interface SkillEntry {
  readonly name: string;
  readonly tagline: string;
  readonly description: string;
  readonly repoUrl: string;
  readonly features: readonly SkillFeature[];
  readonly steps: readonly SkillStep[];
  readonly installCursor: string;
  readonly installClaude: string;
  readonly basedOnName: string;
  readonly basedOnUrl: string;
}

export interface SkillsContent {
  readonly meta: PageMeta;
  readonly eyebrow: string;
  readonly heading: string;
  readonly intro: string;
  readonly featuresHeading: string;
  readonly stepsHeading: string;
  readonly installHeading: string;
  readonly installCursorLabel: string;
  readonly installClaudeLabel: string;
  readonly installNote: string;
  readonly viewOnGithub: string;
  readonly basedOnLabel: string;
  readonly copyLabel: string;
  readonly copiedLabel: string;
  readonly note: string;
  readonly skills: readonly SkillEntry[];
}

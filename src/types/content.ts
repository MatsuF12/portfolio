import type { ExperienceEntry } from '@/types/experience';
import type { ExpertiseGroup } from '@/types/expertise';
import type { PerformanceArea } from '@/types/performance';
import type { Project } from '@/types/project';
import type { UiStrings } from '@/types/ui';

export interface PageMeta {
  readonly title: string;
  readonly description: string;
  readonly keywords: readonly string[];
  readonly location: string;
  readonly ogImageAlt: string;
}

export interface HeroContent {
  readonly eyebrow: string;
  readonly headlinePrefix: string;
  readonly headlineLines: readonly string[];
  readonly description: string;
  readonly meta: readonly { readonly label: string; readonly value: string }[];
}

export interface AboutContent {
  readonly heading: string;
  readonly paragraphs: readonly string[];
  readonly highlights: readonly string[];
}

export interface PerformanceContent {
  readonly intro: { readonly heading: string; readonly body: string };
  readonly pipeline: readonly {
    readonly stage: string;
    readonly detail: string;
  }[];
  readonly areas: readonly PerformanceArea[];
}

export interface ContactContent {
  readonly headingLines: readonly string[];
  readonly body: string;

  readonly prompts: {
    readonly afterPerformance: string;
    readonly afterWork: string;
  };
}

export interface Content {
  readonly meta: PageMeta;
  readonly ui: UiStrings;
  readonly hero: HeroContent;
  readonly about: AboutContent;
  readonly performance: PerformanceContent;
  readonly experience: readonly ExperienceEntry[];
  readonly projects: readonly Project[];
  readonly expertise: readonly ExpertiseGroup[];
  readonly contact: ContactContent;
}

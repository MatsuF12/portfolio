import type { NavId } from '@/types/navigation';
import type { SocialLinkId } from '@/types/profile';
import type { Rating } from '@/types/rating';

export interface UiStrings {
  readonly skipToContent: string;
  readonly primaryNav: string;
  readonly language: string;
  readonly getInTouch: string;
  readonly menu: string;
  readonly close: string;
  readonly backToTop: string;
  readonly opensInNewTab: string;
  readonly emailCopyAction: string;
  readonly emailCopied: string;
  readonly footerLocalTime: string;
  readonly nav: Record<NavId, string>;
  readonly hero: {
    readonly scroll: string;
    readonly showStructure: string;
    readonly hideStructure: string;
  };
  readonly companies: {
    readonly heading: string;
    readonly pauseLabel: string;
    readonly pause: string;
    readonly play: string;
  };
  readonly performance: {
    readonly pipelineHeading: string;
    readonly labCaption: string;
    readonly liveCaption: string;
    readonly measuring: string;
    readonly measureAgain: string;
    readonly interact: string;
    readonly metricsInvite: string;
    readonly scores: Record<string, string>;
    readonly ratings: Record<Rating, string>;
  };
  readonly experience: {
    readonly title: string;
    readonly previously: string;
    readonly previewHint: string;
    readonly previewSite: string;
    readonly previewSectionHint: string;
    readonly previewImageAlt: string;
  };
  readonly work: {
    readonly title: string;
    readonly intro: string;
    readonly challenge: string;
    readonly approach: string;
    readonly contributions: string;
    readonly diagramNote: string;
  };
  readonly stack: { readonly title: string };
  readonly links: Record<SocialLinkId, string> & {
    readonly resumeDisplay: string;
  };
}

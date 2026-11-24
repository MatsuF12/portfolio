export type SocialLinkId = 'email' | 'linkedin' | 'github' | 'resume';

export interface SocialLink {
  readonly id: SocialLinkId;
  readonly href: string;
  
  readonly display?: string;
}

export interface Profile {
  readonly name: string;
  readonly fullName: string;
  readonly role: string;
  readonly location: string;
  readonly links: readonly SocialLink[];
}

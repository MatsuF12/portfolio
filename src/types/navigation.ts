export type NavId =
  | 'about'
  | 'performance'
  | 'experience'
  | 'work'
  | 'stack'
  | 'skills'
  | 'contact';

export interface NavItem {
  readonly id: NavId;
  readonly href: string;
}

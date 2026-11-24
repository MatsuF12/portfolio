export type NavId =
  'about' | 'performance' | 'experience' | 'work' | 'stack' | 'contact';

export interface NavItem {
  readonly id: NavId;
  readonly href: string;
}

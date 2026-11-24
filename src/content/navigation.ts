import type { NavItem } from '@/types/navigation';

/** Section anchors. The labels come from each locale's interface strings. */
export const navigation = [
  { id: 'about', href: '#about' },
  { id: 'performance', href: '#performance' },
  { id: 'experience', href: '#experience' },
  { id: 'work', href: '#work' },
  { id: 'stack', href: '#stack' },
  { id: 'contact', href: '#contact' },
] as const satisfies readonly NavItem[];

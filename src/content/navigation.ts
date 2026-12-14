import type { NavItem } from '@/types/navigation';

export const navigation = [
  { id: 'about', href: '#about' },
  { id: 'performance', href: '#performance' },
  { id: 'experience', href: '#experience' },
  { id: 'work', href: '#work' },
  { id: 'stack', href: '#stack' },
  { id: 'skills', href: '/skills' },
  { id: 'contact', href: '#contact' },
] as const satisfies readonly NavItem[];

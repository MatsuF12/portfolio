import type { Profile } from '@/types/profile';

/** Facts that read the same in every language. */
export const profile: Profile = {
  name: 'Matsu',
  fullName: 'Fabio Matsumoto',
  role: 'Senior Full Stack Engineer',
  location: 'São Paulo, Brazil',
  links: [
    {
      id: 'email',
      href: 'mailto:fabio.matsumoto.dev@gmail.com',
      display: 'fabio.matsumoto.dev@gmail.com',
    },
    {
      id: 'linkedin',
      href: 'https://www.linkedin.com/in/fabio-matsumoto/',
      display: 'linkedin.com/in/fabio-matsumoto',
    },
    {
      id: 'github',
      href: 'https://github.com/hitmain13',
      display: 'github.com/hitmain13',
    },
    { id: 'resume', href: '/fabio-matsumoto-resume.pdf' },
  ],
};

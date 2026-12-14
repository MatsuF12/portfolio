import { profile } from '@/content/profile';

export function profileEmailAddress(): string {
  const email = profile.links.find(({ id }) => id === 'email');
  if (!email) {
    return '';
  }
  if (email.href.startsWith('mailto:')) {
    return email.href.slice('mailto:'.length);
  }
  return email.display ?? email.href;
}

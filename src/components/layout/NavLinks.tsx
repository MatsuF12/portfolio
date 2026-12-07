import { navigation } from '@/content/navigation';
import { getContent } from '@/i18n/getContent';
import { getRequestLocale } from '@/i18n/requestLocale';
import { cn } from '@/lib/cn';

export function NavLinks({ className }: { className?: string }) {
  const { ui } = getContent();
  const locale = getRequestLocale();

  return (
    <ul
      className={cn(
        'text-label font-mono tracking-[0.08em] uppercase',
        className,
      )}
    >
      {navigation.map(({ id, href }) => (
        <li key={id}>
          <a
            href={
              id === 'skills' && locale !== 'en' ? `/${locale}/skills` : href
            }
            className="text-ink-muted hover:text-ink block py-3 transition-colors"
          >
            {ui.nav[id]}
          </a>
        </li>
      ))}
    </ul>
  );
}

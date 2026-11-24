import { Fit } from '@/components/ui/Fit';
import { profile } from '@/content/profile';
import { getContent } from '@/i18n/getContent';

export function ContactLinks() {
  const { links } = getContent().ui;

  return (
    <ul>
      {profile.links.map(({ id, href, display }) => (
        <li key={id} className="border-line border-t last:border-b">
          <a
            href={href}
            {...(href.startsWith('http') && {
              target: '_blank',
              rel: 'noreferrer',
            })}
            className="group grid items-baseline gap-1 py-5 md:grid-cols-[6rem_1fr] md:gap-4"
          >
            <span className="text-label text-ink-muted font-mono tracking-[0.08em] uppercase">
              <Fit>{links[id]}</Fit>
            </span>
            <span className="font-display decoration-accent text-xl font-bold tracking-tight [overflow-wrap:anywhere] underline-offset-8 group-hover:underline xl:text-3xl">
              <Fit>{display ?? links.resumeDisplay}</Fit>
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}

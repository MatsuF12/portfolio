import { AtmosphereFill } from '@/components/atmosphere/AtmosphereFill';
import { profile } from '@/content/profile';
import { getContent } from '@/i18n/getContent';
import { cn } from '@/lib/cn';
import { actionControlClassName } from './actionControl';
import { Fit } from './Fit';
import { SectionFrame, sectionSurfaceClassName } from './Section';
import { sectionPaddingCompactClassName } from './sectionSpacing';

interface ContactCtaProps {
  readonly text: string;
}

/** A short invitation to get in touch, placed between the longer sections. */
export function ContactCta({ text }: ContactCtaProps) {
  const { links } = getContent().ui;
  const email = profile.links.find(({ id }) => id === 'email');
  const resume = profile.links.find(({ id }) => id === 'resume');

  return (
    <aside className={sectionSurfaceClassName}>
      <AtmosphereFill />
      <SectionFrame className={sectionPaddingCompactClassName}>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <p className="font-display max-w-[28rem] text-3xl leading-tight font-bold tracking-tight md:text-4xl">
            <Fit>{text}</Fit>
          </p>
          <p className="flex flex-wrap gap-x-6 gap-y-2">
            {email && (
              <a
                href={email.href}
                className={cn(
                  actionControlClassName,
                  'text-ink hover:text-accent underline-offset-4 hover:underline',
                )}
              >
                <Fit>{links.email}</Fit>
              </a>
            )}
            {resume && (
              <a
                href={resume.href}
                className={cn(
                  actionControlClassName,
                  'text-ink hover:text-accent underline-offset-4 hover:underline',
                )}
              >
                <Fit>{links.resume}</Fit>
              </a>
            )}
          </p>
        </div>
      </SectionFrame>
    </aside>
  );
}

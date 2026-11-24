import { SectionSeigaihaWash } from '@/components/atmosphere/seigaiha/SectionSeigaihaWash';
import { profile } from '@/content/profile';
import { getContent } from '@/i18n/getContent';
import { cn } from '@/lib/cn';
import { actionControlClassName } from './actionControl';
import { SectionFrame } from './Section';
import styles from './section.module.css';

interface ContactCtaProps {
  readonly text: string;
}

/** A short invitation to get in touch, placed between the longer sections. */
export function ContactCta({ text }: ContactCtaProps) {
  const { links } = getContent().ui;
  const email = profile.links.find(({ id }) => id === 'email');
  const resume = profile.links.find(({ id }) => id === 'resume');

  return (
    <aside className={styles.section}>
      <SectionSeigaihaWash />
      <SectionFrame>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <p className="font-display max-w-[28rem] text-3xl leading-tight font-bold tracking-tight md:text-4xl">
            {text}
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
                {links.email}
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
                {links.resume}
              </a>
            )}
          </p>
        </div>
      </SectionFrame>
    </aside>
  );
}

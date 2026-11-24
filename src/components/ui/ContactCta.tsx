import { profile } from '@/content/profile';
import { getContent } from '@/i18n/getContent';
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
      <SectionFrame>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <p className="font-display max-w-[28rem] text-3xl leading-tight font-bold tracking-tight md:text-4xl">
            {text}
          </p>
          <p className="text-label flex gap-6 font-mono tracking-[0.08em] uppercase">
            {email && (
              <a
                href={email.href}
                className="hover:text-accent py-3 underline-offset-4 hover:underline"
              >
                {links.email}
              </a>
            )}
            {resume && (
              <a
                href={resume.href}
                className="hover:text-accent py-3 underline-offset-4 hover:underline"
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

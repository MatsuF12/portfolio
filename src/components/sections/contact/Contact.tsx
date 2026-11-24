import { Fit } from '@/components/ui/Fit';
import { cn } from '@/lib/cn';
import { Section } from '@/components/ui/Section';
import { getContent } from '@/i18n/getContent';
import { titleToBodyClassName } from '@/components/ui/sectionSpacing';
import { ContactLinks } from './ContactLinks';

export function Contact() {
  const { contact } = getContent();

  return (
    <Section id="contact" aria-labelledby="contact-title">
      <h2
        id="contact-title"
        className="reveal-on-scroll font-display text-[clamp(2.75rem,min(9vw,14svh),9rem)] leading-[0.94] font-black tracking-[-0.045em]"
      >
        {contact.headingLines.map((line) => (
          <span key={line} className="block">
            <Fit>{line}</Fit>
          </span>
        ))}
      </h2>
      <div className={cn('grid gap-10 md:grid-cols-12', titleToBodyClassName)}>
        <p className="text-lead text-ink-muted text-pretty md:col-span-4">
          <Fit>{contact.body}</Fit>
        </p>
        <div className="md:col-span-8 md:col-start-5">
          <ContactLinks />
        </div>
      </div>
    </Section>
  );
}

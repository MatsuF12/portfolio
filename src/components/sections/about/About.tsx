import { Fit } from '@/components/ui/Fit';
import { cn } from '@/lib/cn';
import { Section } from '@/components/ui/Section';
import { titleToBodyClassName } from '@/components/ui/sectionSpacing';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { getContent } from '@/i18n/getContent';
import { AboutPortrait } from './AboutPortrait';

export function About() {
  const { about } = getContent();
  const [lead, ...paragraphs] = about.paragraphs;

  return (
    <Section id="about" aria-labelledby="about-title">
      <div className="grid min-w-0 gap-y-8 md:grid-cols-12 md:grid-rows-[auto_1fr] md:gap-x-10 md:gap-y-0">
        <div className="min-w-0 md:col-span-7 md:col-start-6 md:row-start-1">
          <SectionTitle id="about-title" plainOnNarrow>
            {about.heading}
          </SectionTitle>
        </div>
        <AboutPortrait className="min-w-0 max-md:w-full max-md:max-w-full md:col-span-4 md:col-start-1 md:row-span-2 md:row-start-1 md:mt-3" />
        <div className="min-w-0 md:col-span-7 md:col-start-6 md:row-start-2">
          <p
            className={cn(
              'text-lead max-w-[38rem] text-pretty max-md:mt-0',
              titleToBodyClassName,
            )}
          >
            <Fit>{lead}</Fit>
          </p>
          {paragraphs.map((paragraph) => (
            <p
              key={paragraph}
              className="text-ink-muted mt-5 max-w-[38rem] text-pretty"
            >
              <Fit>{paragraph}</Fit>
            </p>
          ))}
          <ul className="border-line text-label mt-12 border-t pt-5 font-mono tracking-[0.08em] uppercase max-md:grid max-md:grid-flow-col max-md:grid-cols-2 max-md:grid-rows-3 max-md:gap-x-6 max-md:gap-y-2 md:flex md:flex-wrap md:gap-x-6 md:gap-y-2">
            {about.highlights.map((highlight) => (
              <li
                key={highlight}
                className="hover:text-accent transition-colors"
              >
                <Fit>{highlight}</Fit>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}

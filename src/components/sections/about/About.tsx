import { Fit } from '@/components/ui/Fit';
import { Section } from '@/components/ui/Section';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { getContent } from '@/i18n/getContent';
import { PortraitPlaceholder } from './PortraitPlaceholder';

export function About() {
  const { about } = getContent();
  const [lead, ...paragraphs] = about.paragraphs;

  return (
    <Section id="about" aria-labelledby="about-title">
      <div className="grid gap-y-8 md:grid-cols-12 md:grid-rows-[auto_1fr] md:gap-x-10 md:gap-y-0">
        <div className="md:col-span-7 md:col-start-6 md:row-start-1">
          <SectionTitle id="about-title">{about.heading}</SectionTitle>
        </div>
        <PortraitPlaceholder className="max-md:max-w-96 md:col-span-4 md:col-start-1 md:row-span-2 md:row-start-1 md:mt-3" />
        <div className="md:col-span-7 md:col-start-6 md:row-start-2">
          <p className="text-lead max-w-[38rem] text-pretty md:mt-10">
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
          <ul className="border-line text-label mt-12 flex flex-wrap gap-x-6 gap-y-2 border-t pt-5 font-mono tracking-[0.08em] uppercase">
            {about.highlights.map((highlight) => (
              <li key={highlight}>
                <Fit>{highlight}</Fit>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}

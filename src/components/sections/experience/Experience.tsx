import { Section } from '@/components/ui/Section';
import { blockStackClassName } from '@/components/ui/sectionSpacing';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { getContent } from '@/i18n/getContent';
import { ExperienceRow } from './ExperienceRow';

export function Experience() {
  const { experience, ui } = getContent();

  return (
    <Section id="experience" aria-labelledby="experience-title">
      <SectionTitle id="experience-title">{ui.experience.title}</SectionTitle>
      <ol className={blockStackClassName}>
        {experience.map((entry) => (
          <ExperienceRow
            key={entry.companyId}
            entry={entry}
            previouslyLabel={ui.experience.previously}
          />
        ))}
      </ol>
    </Section>
  );
}

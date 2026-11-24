import { Section } from '@/components/ui/Section';
import { blockStackClassName } from '@/components/ui/sectionSpacing';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { getContent } from '@/i18n/getContent';
import { ExperienceRow } from './ExperienceRow';

export function Experience() {
  const { experience, ui } = getContent();

  return (
    <Section id="experience" aria-labelledby="experience-title">
      <SectionTitle id="experience-title" accent>
        {ui.experience.title}
      </SectionTitle>
      <p id="experience-preview-hint" className="sr-only">
        {ui.experience.previewSectionHint}
      </p>
      <ol
        className={blockStackClassName}
        aria-describedby="experience-preview-hint"
      >
        {experience.map((entry) => (
          <ExperienceRow
            key={entry.companyId}
            entry={entry}
            previouslyLabel={ui.experience.previously}
            previewHint={ui.experience.previewHint}
            previewSite={ui.experience.previewSite}
            previewImageAltTemplate={ui.experience.previewImageAlt}
          />
        ))}
      </ol>
    </Section>
  );
}

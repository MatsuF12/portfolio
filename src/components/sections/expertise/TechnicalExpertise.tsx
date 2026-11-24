import { Section } from '@/components/ui/Section';
import { blockStackClassName } from '@/components/ui/sectionSpacing';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { getContent } from '@/i18n/getContent';
import { PrimaryExpertise } from './PrimaryExpertise';
import { SecondaryExpertise } from './SecondaryExpertise';
import { TossedLogos } from './TossedLogos';

export function TechnicalExpertise() {
  const { expertise, ui } = getContent();
  const primary = expertise.filter(({ emphasis }) => emphasis === 'primary');
  const secondary = expertise.filter(
    ({ emphasis }) => emphasis === 'secondary',
  );

  return (
    <Section
      id="stack"
      aria-labelledby="stack-title"
      contentClassName="pb-0 md:pb-0"
    >
      {/* Bottom padding sits inside the stage so overflow clips on the sheet edge. */}
      <div className="relative pb-20 md:pb-32">
        <SectionTitle id="stack-title">{ui.stack.title}</SectionTitle>
        <div className={blockStackClassName}>
          {primary.map((group) => (
            <PrimaryExpertise key={group.id} group={group} />
          ))}
        </div>
        <SecondaryExpertise groups={secondary} />
        <TossedLogos />
      </div>
    </Section>
  );
}

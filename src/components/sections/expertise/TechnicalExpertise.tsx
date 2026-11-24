import { Section } from '@/components/ui/Section';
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
    <Section id="stack" aria-labelledby="stack-title">
      {/* The logos fly over the title and the main lists, and are cut off at
          the divider that opens the secondary lists. */}
      <div className="relative">
        <SectionTitle id="stack-title">{ui.stack.title}</SectionTitle>
        <div className="mt-12 md:mt-20">
          {primary.map((group) => (
            <PrimaryExpertise key={group.id} group={group} />
          ))}
        </div>
        <TossedLogos />
      </div>
      <SecondaryExpertise groups={secondary} />
    </Section>
  );
}

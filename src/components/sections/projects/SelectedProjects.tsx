import { AtmosphereFill } from '@/components/atmosphere/AtmosphereFill';
import { Fit } from '@/components/ui/Fit';
import { SectionFrame, sectionSurfaceClassName } from '@/components/ui/Section';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { getContent } from '@/i18n/getContent';
import { ProjectSheet } from './ProjectSheet';

export function SelectedProjects() {
  const { projects, ui } = getContent();

  return (
    <section
      id="work"
      aria-labelledby="work-title"
      className={sectionSurfaceClassName}
    >
      <AtmosphereFill />
      <SectionFrame>
        <SectionTitle id="work-title">{ui.work.title}</SectionTitle>
        <p className="text-lead text-ink-muted mt-6 max-w-[36rem] text-pretty">
          <Fit>{ui.work.intro}</Fit>
        </p>
      </SectionFrame>
      {projects.map((project) => (
        <ProjectSheet key={project.slug} project={project} />
      ))}
    </section>
  );
}

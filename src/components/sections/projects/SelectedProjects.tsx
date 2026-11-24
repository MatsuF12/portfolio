import { SectionSeigaihaWash } from '@/components/atmosphere/seigaiha/SectionSeigaihaWash';
import { SectionFrame } from '@/components/ui/Section';
import { SectionTitle } from '@/components/ui/SectionTitle';
import styles from '@/components/ui/section.module.css';
import { getContent } from '@/i18n/getContent';
import { ProjectSheet } from './ProjectSheet';

export function SelectedProjects() {
  const { projects, ui } = getContent();

  return (
    <section id="work" aria-labelledby="work-title" className={styles.section}>
      <SectionSeigaihaWash />
      <SectionFrame>
        <SectionTitle id="work-title">{ui.work.title}</SectionTitle>
        <p className="text-lead text-ink-muted mt-6 max-w-[36rem] text-pretty">
          {ui.work.intro}
        </p>
      </SectionFrame>
      {projects.map((project) => (
        <ProjectSheet key={project.slug} project={project} />
      ))}
    </section>
  );
}

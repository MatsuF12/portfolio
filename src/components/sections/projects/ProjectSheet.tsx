import { AtmosphereFill } from '@/components/atmosphere/AtmosphereFill';
import { Container } from '@/components/ui/Container';
import { Fit } from '@/components/ui/Fit';
import { companies } from '@/content/companies';
import { sectionPaddingCompactClassName } from '@/components/ui/sectionSpacing';
import { cn } from '@/lib/cn';
import type { Project } from '@/types/project';
import { LayerDiagram } from './LayerDiagram';
import { ProjectFacts } from './ProjectFacts';
import styles from './projects.module.css';

export function ProjectSheet({ project }: { project: Project }) {
  const company = project.companyId && companies[project.companyId];

  return (
    <article
      className={cn(
        styles.sheet,
        'scroll-sheet-edge atmosphere-surface',
        sectionPaddingCompactClassName,
      )}
    >
      <AtmosphereFill />
      <Container className="grid gap-x-10 gap-y-10 lg:grid-cols-12">
        <header className="lg:col-span-7">
          {company && (
            <p className="text-label text-ink-muted mb-4 font-mono tracking-[0.08em] uppercase">
              {company.name}
            </p>
          )}
          <h3 className="font-display text-4xl leading-none font-black tracking-[-0.03em] md:text-6xl">
            <Fit>{project.title}</Fit>
          </h3>
          <p className="text-lead text-ink-muted mt-6 max-w-[40rem] text-pretty">
            <Fit>{project.overview}</Fit>
          </p>
        </header>
        <div className="lg:col-span-5 lg:row-span-2">
          <LayerDiagram layers={project.layers} />
          <ul className="text-label mt-6 flex flex-wrap gap-x-4 gap-y-1 font-mono">
            {project.stack.map((technology) => (
              <li
                key={technology}
                className="hover:text-accent transition-colors"
              >
                {technology}
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-7">
          <ProjectFacts
            challenge={project.challenge}
            approach={project.approach}
            contributions={project.contributions}
          />
        </div>
      </Container>
    </article>
  );
}

import { Fit } from '@/components/ui/Fit';
import { Section } from '@/components/ui/Section';
import { blockStackClassName } from '@/components/ui/sectionSpacing';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { lighthouseReport } from '@/content/lighthouse';
import { getContent } from '@/i18n/getContent';
import { PerformanceAreas } from './PerformanceAreas';
import { RenderPipeline } from './RenderPipeline';
import { ScoreGrid } from './ScoreGrid.client';
import { WebVitals } from './WebVitals.client';

export function Performance() {
  const { performance, ui } = getContent();
  const labels = ui.performance;

  return (
    <Section id="performance" aria-labelledby="performance-title">
      <div className="grid gap-8 md:grid-cols-12">
        <SectionTitle id="performance-title" className="md:col-span-8">
          {performance.intro.heading}
        </SectionTitle>
        <p className="text-lead text-ink-muted self-end text-pretty md:col-span-4">
          <Fit>{performance.intro.body}</Fit>
        </p>
      </div>
      <div className={blockStackClassName}>
        <p className="text-label mb-5 font-mono tracking-[0.08em] uppercase">
          <Fit>{labels.pipelineHeading}</Fit>
        </p>
        <RenderPipeline />
        <div className="mt-10">
          <ScoreGrid
            caption={labels.labCaption}
            scoreLabels={labels.scores}
            ratingLabels={labels.ratings}
          />
          <WebVitals
            caption={labels.liveCaption}
            pendingLabels={{
              measuring: labels.measuring,
              measureAgain: labels.measureAgain,
              interact: labels.interact,
            }}
            ratingLabels={labels.ratings}
          />
          <p className="mt-8 max-w-md text-right text-sm text-pretty text-ink-muted/80 md:ml-auto">
            <a
              href="#contact"
              className="transition-colors duration-300 hover:text-ink"
            >
              <Fit>{labels.metricsInvite}</Fit>
            </a>
          </p>
        </div>
      </div>
      <div className={blockStackClassName}>
        <PerformanceAreas />
      </div>
    </Section>
  );
}

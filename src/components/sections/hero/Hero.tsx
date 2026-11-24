import { SeigaihaPattern } from '@/components/atmosphere/seigaiha/SeigaihaPattern';
import seigaihaStyles from '@/components/atmosphere/seigaiha/seigaiha.module.css';
import { FULL_PAGE_SEIGAIHA } from '@/config/atmosphere';
import { Container } from '@/components/ui/Container';
import { Label } from '@/components/ui/Label';
import { getContent } from '@/i18n/getContent';
import { cn } from '@/lib/cn';
import styles from './hero.module.css';
import { HeroDescription } from './HeroDescription';
import { HeroHeadline } from './HeroHeadline';
import { HeroMeta } from './HeroMeta';
import { ScrollCue } from './ScrollCue';
import { StructureLens } from './structure/StructureLens.client';

export function Hero() {
  const { hero, ui } = getContent();
  // The wave below the headline: the meta rows first, then these two.
  const descriptionStep = hero.meta.length;

  return (
    <section
      className={cn(
        'section-sheet-end relative isolate flex min-h-svh flex-col overflow-clip',
        !FULL_PAGE_SEIGAIHA && 'bg-canvas',
      )}
    >
      {!FULL_PAGE_SEIGAIHA && (
        <SeigaihaPattern
          className={cn(
            'absolute inset-0 -z-10',
            seigaihaStyles.patternHero,
          )}
        />
      )}
      <Container className="flex flex-1 flex-col justify-end pt-28 pb-8 md:pb-10">
        <div
          className={cn(
            styles.fade,
            'mb-6 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3 md:mb-10',
          )}
        >
          <Label data-component="Label" className="text-ink">
            {hero.eyebrow}
          </Label>
          <StructureLens
            showLabel={ui.hero.showStructure}
            hideLabel={ui.hero.hideStructure}
          />
        </div>
        <HeroHeadline lines={hero.headlineLines} />
        <div className="border-line mt-10 grid gap-8 border-t pt-6 md:mt-12 md:grid-cols-12">
          <HeroMeta items={hero.meta} className="md:col-span-4" />
          <HeroDescription
            step={descriptionStep}
            className="md:col-span-6 md:col-start-6"
          >
            {hero.description}
          </HeroDescription>
          <ScrollCue
            label={ui.hero.scroll}
            step={descriptionStep + 1}
            className="hidden self-end justify-self-end md:col-span-1 md:col-start-12 md:flex"
          />
        </div>
      </Container>
    </section>
  );
}

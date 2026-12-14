import { SiteFooter } from '@/components/layout/SiteFooter';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { SkipLink } from '@/components/layout/SkipLink';
import { Section } from '@/components/ui/Section';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { actionControlClassName } from '@/components/ui/actionControl';
import { CopyCodeButton } from '@/components/ui/CopyCodeButton.client';
import { Fit } from '@/components/ui/Fit';
import { ExternalLinkIcon } from '@/components/ui/icons/ExternalLinkIcon';
import { inlineIconClassName } from '@/components/ui/icons/inlineIcon';
import { titleToBodyClassName } from '@/components/ui/sectionSpacing';
import { getSkillsContent } from '@/i18n/getSkillsContent';
import type { Locale } from '@/i18n/locales';
import { setRequestLocale } from '@/i18n/requestLocale';
import { cn } from '@/lib/cn';
import { newTabLinkProps } from '@/lib/isExternalHref';

export function SkillsPage({ locale }: { readonly locale: Locale }) {
  setRequestLocale(locale);
  const content = getSkillsContent(locale);
  const [skill] = content.skills;

  return (
    <>
      <SkipLink />
      <SiteHeader />
      <main id="main">
        <Section id="skills" aria-labelledby="skills-title">
          <p className="text-label font-mono tracking-[0.08em] uppercase">
            {content.eyebrow}
          </p>
          <h1
            id="skills-title"
            className="font-display text-title mt-4 leading-[0.98] font-black tracking-[-0.04em] text-balance"
          >
            <Fit>{content.heading}</Fit>
          </h1>
          <p
            className={cn(
              'text-lead mt-6 max-w-[38rem] text-pretty',
              titleToBodyClassName,
            )}
          >
            <Fit>{content.intro}</Fit>
          </p>
          <p className="text-label mt-8 font-mono tracking-[0.08em] uppercase">
            {content.note}
          </p>
        </Section>

        <Section id="skill" aria-labelledby="skill-title">
          <SectionTitle id="skill-title">{skill.name}</SectionTitle>
          <p className="font-display mt-4 max-w-[38rem] text-2xl leading-tight font-bold tracking-tight md:text-3xl">
            <Fit>{skill.tagline}</Fit>
          </p>
          <p className="text-ink-muted mt-5 max-w-[38rem] text-pretty">
            <Fit>{skill.description}</Fit>
          </p>
          <p className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
            <a
              href={skill.repoUrl}
              {...newTabLinkProps(skill.repoUrl)}
              className={cn(
                actionControlClassName,
                'text-ink hover:text-accent underline-offset-4 hover:underline',
              )}
            >
              <Fit
                inline
                suffix={<ExternalLinkIcon className={inlineIconClassName} />}
              >
                {content.viewOnGithub}
              </Fit>
            </a>
            <a
              href={skill.basedOnUrl}
              {...newTabLinkProps(skill.basedOnUrl)}
              className={cn(
                actionControlClassName,
                'text-ink-muted hover:text-accent underline-offset-4 hover:underline',
              )}
            >
              <Fit
                inline
                suffix={<ExternalLinkIcon className={inlineIconClassName} />}
              >
                {`${content.basedOnLabel} ${skill.basedOnName}`}
              </Fit>
            </a>
          </p>
        </Section>

        <Section id="features" aria-labelledby="features-title">
          <SectionTitle id="features-title">
            {content.featuresHeading}
          </SectionTitle>
          <ul className="mt-10 grid gap-x-10 gap-y-8 md:grid-cols-2">
            {skill.features.map((feature) => (
              <li key={feature.title}>
                <h3 className="font-display text-xl leading-tight font-bold tracking-tight">
                  {feature.title}
                </h3>
                <p className="text-ink-muted mt-2 max-w-[32rem] text-pretty">
                  {feature.detail}
                </p>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="how-it-works" aria-labelledby="how-it-works-title">
          <SectionTitle id="how-it-works-title">
            {content.stepsHeading}
          </SectionTitle>
          <ol className="mt-10 grid gap-x-10 gap-y-8 md:grid-cols-2">
            {skill.steps.map((step, index) => (
              <li key={step.title}>
                <p className="text-label font-mono tracking-[0.08em]">
                  {String(index + 1).padStart(2, '0')}
                </p>
                <h3 className="font-display mt-2 text-xl leading-tight font-bold tracking-tight">
                  {step.title}
                </h3>
                <p className="text-ink-muted mt-2 max-w-[32rem] text-pretty">
                  {step.detail}
                </p>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="install" aria-labelledby="install-title">
          <SectionTitle id="install-title">
            {content.installHeading}
          </SectionTitle>
          <div className="mt-10 grid gap-8 md:grid-cols-2">
            {[
              {
                label: content.installCursorLabel,
                command: skill.installCursor,
              },
              {
                label: content.installClaudeLabel,
                command: skill.installClaude,
              },
            ].map(({ label, command }) => (
              <div key={label}>
                <h3 className="font-display text-xl leading-tight font-bold tracking-tight">
                  {label}
                </h3>
                <div className="relative mt-4">
                  <pre className="border-line bg-canvas/30 overflow-x-auto rounded-lg border p-4 pr-24 font-mono text-sm leading-relaxed whitespace-pre">
                    {command}
                  </pre>
                  <CopyCodeButton
                    text={command}
                    copyLabel={content.copyLabel}
                    copiedLabel={content.copiedLabel}
                  />
                </div>
              </div>
            ))}
          </div>
          <p className="text-ink-muted mt-8 max-w-[38rem] text-pretty">
            {content.installNote}
          </p>
        </Section>
      </main>
      <SiteFooter />
    </>
  );
}

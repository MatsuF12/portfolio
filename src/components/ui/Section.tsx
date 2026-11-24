import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import { AtmosphereFill } from '@/components/atmosphere/AtmosphereFill';
import { cn } from '@/lib/cn';
import { Container } from './Container';
import styles from './section.module.css';
import { sectionPaddingClassName } from './sectionSpacing';

/** Classes for an opaque section that shows the fixed atmosphere. */
export const sectionSurfaceClassName = cn(styles.section, 'atmosphere-surface');

export function Section({
  className,
  contentClassName,
  children,
  plain = false,
  ...props
}: SectionProps) {
  return (
    <section className={cn(sectionSurfaceClassName, className)} {...props}>
      <AtmosphereFill />
      <SectionFrame enabled={!plain} className={contentClassName}>
        {children}
      </SectionFrame>
    </section>
  );
}

export function SectionFrame({
  children,
  enabled = true,
  className,
}: SectionFrameProps) {
  if (!enabled) return children;

  return (
    <div className={styles.clip}>
      <div className={cn(styles.sheet, 'scroll-sheet-edge')}>
        <Container className={cn(sectionPaddingClassName, className)}>
          {children}
        </Container>
      </div>
    </div>
  );
}

interface SectionProps extends ComponentPropsWithoutRef<'section'> {
  /**
   * Skip the scroll transition. Used by sections whose own layout already
   * moves with the scroll, so the two effects do not fight.
   */
  readonly plain?: boolean;
  readonly contentClassName?: string;
}

interface SectionFrameProps {
  readonly children: ReactNode;
  readonly enabled?: boolean;
  readonly className?: string;
}
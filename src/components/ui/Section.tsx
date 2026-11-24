import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import { AtmosphereFill } from '@/components/atmosphere/AtmosphereFill';
import { cn } from '@/lib/cn';
import { Container } from './Container';
import styles from './section.module.css';

/** Classes for an opaque section that shows the fixed atmosphere. */
export const sectionSurfaceClassName = cn(styles.section, 'atmosphere-surface');

interface SectionProps extends ComponentPropsWithoutRef<'section'> {
  /**
   * Skip the scroll transition. Used by sections whose own layout already
   * moves with the scroll, so the two effects do not fight.
   */
  readonly plain?: boolean;
  /** Overrides for the inner spacing, such as a shorter bottom padding. */
  readonly contentClassName?: string;
}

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

interface SectionFrameProps {
  readonly children: ReactNode;
  readonly enabled?: boolean;
  readonly className?: string;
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
        <Container className={cn('py-20 md:py-32', className)}>
          {children}
        </Container>
      </div>
    </div>
  );
}

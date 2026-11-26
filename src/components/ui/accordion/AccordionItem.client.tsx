'use client';

import { useState, type ReactNode } from 'react';
import { ChevronUpIcon } from '@/components/ui/icons/ChevronUpIcon';
import { cn } from '@/lib/cn';
import styles from './accordion.module.css';
import { accordionIds } from './accordionIds';

export function AccordionItem({
  id,
  title,
  children,
  defaultOpen = false,
  className,
}: AccordionItemProps) {
  const [open, setOpen] = useState(defaultOpen);
  const { buttonId, panelId } = accordionIds(id);

  return (
    <div className={cn('border-line border-b last:border-b-0', className)}>
      <h3 className="text-label font-mono tracking-[0.08em] uppercase">
        <button
          type="button"
          id={buttonId}
          className={styles.trigger}
          aria-expanded={open}
          aria-controls={panelId}
          data-expanded={open}
          onClick={() => setOpen((expanded) => !expanded)}
        >
          <span className="min-w-0 flex-1 text-pretty">{title}</span>
          <ChevronUpIcon className={styles.chevron} />
        </button>
      </h3>
      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        aria-hidden={!open}
        inert={open ? undefined : true}
        className={styles.panel}
        data-expanded={open}
      >
        <div className={styles.panelInner}>{children}</div>
      </div>
    </div>
  );
}

interface AccordionItemProps {
  readonly id: string;
  readonly title: ReactNode;
  readonly children: ReactNode;
  readonly defaultOpen?: boolean;
  readonly className?: string;
}
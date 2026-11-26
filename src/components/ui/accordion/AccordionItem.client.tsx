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
    <div
      className={cn(
        'border-line bg-canvas/30 rounded-lg border font-mono tracking-[0.04em]',
        className,
      )}
    >
      <h3 className="m-0 p-0">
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

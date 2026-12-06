import { describe, expect, it } from 'vitest';
import { accordionIds } from '@/components/ui/accordion/accordionIds';

describe('accordionIds', () => {
  it('returns stable trigger and panel ids from the section id', () => {
    expect(accordionIds('rendering')).toEqual({
      buttonId: 'accordion-rendering-trigger',
      panelId: 'accordion-rendering-panel',
    });
  });
});

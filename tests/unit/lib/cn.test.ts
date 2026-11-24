import { describe, expect, it } from 'vitest';
import { cn } from '@/lib/cn';

describe('cn', () => {
  it('merges conflicting Tailwind text utilities and keeps the last intent', () => {
    expect(cn('text-ink', 'text-ink-muted')).toBe('text-ink-muted');
  });

  it('preserves custom text-* font sizes next to color classes', () => {
    expect(cn('text-label text-ink')).toBe('text-label text-ink');
  });

  it('returns an empty string when called with no inputs', () => {
    expect(cn()).toBe('');
  });
});

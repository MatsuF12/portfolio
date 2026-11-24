import { describe, expect, it } from 'vitest';
import { FULL_PAGE_SEIGAIHA } from '@/config/atmosphere';

describe('atmosphere config', () => {
  it('enables the full-page seigaiha wash flag', () => {
    expect(FULL_PAGE_SEIGAIHA).toBe(true);
  });
});

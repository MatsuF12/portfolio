import { renderHook } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { useGridColumnCount } from '@/hooks/useGridColumnCount';

describe('useGridColumnCount', () => {
  it('reads the wide column count when the md breakpoint already matches', () => {
    vi.spyOn(window, 'matchMedia').mockImplementation((query) => ({
      matches: true,
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }));

    const { result } = renderHook(() => useGridColumnCount(2, 5));
    expect(result.current).toBe(5);
  });

  it('reads the narrow column count below the md breakpoint', () => {
    vi.spyOn(window, 'matchMedia').mockImplementation((query) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }));

    const { result } = renderHook(() => useGridColumnCount(2, 5));
    expect(result.current).toBe(2);
  });
});
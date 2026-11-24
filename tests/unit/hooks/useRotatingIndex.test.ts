import { renderHook, act } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { useRotatingIndex } from '@/hooks/useRotatingIndex';

describe('useRotatingIndex', () => {
  it('holds at zero while inactive', () => {
    const { result } = renderHook(() => useRotatingIndex(4, 500, false));
    act(() => {
      vi.advanceTimersByTime(2000);
    });
    expect(result.current).toBe(0);
  });

  it('advances on an interval and wraps around', () => {
    const { result } = renderHook(() => useRotatingIndex(3, 400, true));
    expect(result.current).toBe(0);
    act(() => {
      vi.advanceTimersByTime(400);
    });
    expect(result.current).toBe(1);
    act(() => {
      vi.advanceTimersByTime(800);
    });
    expect(result.current).toBe(0);
  });

  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });
});

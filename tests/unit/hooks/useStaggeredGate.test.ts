import { renderHook, act } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { useStaggeredGate } from '@/hooks/useStaggeredGate';

describe('useStaggeredGate', () => {
  it('stays closed while inactive', () => {
    const { result } = renderHook(() => useStaggeredGate(false, 100));
    expect(result.current).toBe(false);
  });

  it('opens immediately when the delay is zero', () => {
    const raf = stubRafSync();

    const { result } = renderHook(() => useStaggeredGate(true, 0));
    expect(result.current).toBe(true);
    raf.mockRestore();
  });

  it('opens after the configured delay while active', () => {
    const { result, rerender } = renderHook(
      ({ active, delay }) => useStaggeredGate(active, delay),
      { initialProps: { active: true, delay: 200 } },
    );

    expect(result.current).toBe(false);
    act(() => {
      vi.advanceTimersByTime(200);
    });
    expect(result.current).toBe(true);

    rerender({ active: false, delay: 200 });
    expect(result.current).toBe(false);
  });

  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  function stubRafSync() {
    return vi
      .spyOn(window, 'requestAnimationFrame')
      .mockImplementation((cb) => {
        cb(0);
        return 1;
      });
  }
});

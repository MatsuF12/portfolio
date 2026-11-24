import { renderHook, act } from '@testing-library/react';
import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from 'vitest';
import {
  gridStaggerDelayMs,
  useCountAnimation,
} from '@/hooks/useCountAnimation';

describe('gridStaggerDelayMs', () => {
  it('staggers grid counters row by row with the configured offset', () => {
    expect(gridStaggerDelayMs(0, 5)).toBe(0);
    expect(gridStaggerDelayMs(4, 5)).toBe(1400);
    expect(gridStaggerDelayMs(5, 5)).toBe(1750);
    expect(gridStaggerDelayMs(1, 2, 2)).toBe(1050);
  });
});

describe('useCountAnimation', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it('animates toward the target when motion is allowed', () => {
    vi.spyOn(window, 'matchMedia').mockReturnValue({
      matches: false,
      media: '(prefers-reduced-motion: reduce)',
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    });

    let frame: FrameRequestCallback | undefined;
    vi.spyOn(window, 'requestAnimationFrame').mockImplementation((cb) => {
      frame = cb;
      return 1;
    });

    const { result } = renderHook(() => useCountAnimation(0, 100, true));
    act(() => {
      vi.runAllTimers();
      frame?.(0);
      frame?.(700);
      frame?.(1400);
    });
    expect(result.current.progress).toBeGreaterThan(0);
    expect(result.current.value).toBeGreaterThan(0);
  });

  it('jumps straight to the target when reduced motion is preferred', () => {
    vi.spyOn(window, 'matchMedia').mockReturnValue({
      matches: true,
      media: '(prefers-reduced-motion: reduce)',
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    });
    vi.spyOn(window, 'requestAnimationFrame').mockImplementation((cb) => {
      cb(performance.now());
      return 1;
    });

    const { result } = renderHook(() => useCountAnimation(100, 42, true));
    act(() => {
      vi.runAllTimers();
    });
    expect(result.current).toEqual({ value: 42, progress: 1 });
  });

  it('stays at the origin while inactive', () => {
    const { result } = renderHook(() => useCountAnimation(100, 42, false));
    expect(result.current).toEqual({ value: 100, progress: 0 });
  });
});
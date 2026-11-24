import { createRef } from 'react';
import { renderHook, act } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { useInView } from '@/hooks/useInView';

describe('useInView', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('becomes true once the observed element intersects the viewport', () => {
    let callback: IntersectionObserverCallback = () => {};
    const observer = {
      observe: vi.fn(),
      disconnect: vi.fn(),
      unobserve: vi.fn(),
      takeRecords: vi.fn(),
      root: null,
      rootMargin: '',
      thresholds: [],
    };

    vi.stubGlobal(
      'IntersectionObserver',
      vi.fn().mockImplementation((cb: IntersectionObserverCallback) => {
        callback = cb;
        return observer;
      }),
    );

    const ref = createRef<HTMLDivElement>();
    const element = document.createElement('div');
    ref.current = element;

    const { result } = renderHook(() => useInView(ref, { threshold: 0.4 }));

    expect(result.current).toBe(false);
    act(() => {
      callback(
        [
          { isIntersecting: true, target: element } as unknown as IntersectionObserverEntry,
        ],
        observer as unknown as IntersectionObserver,
      );
    });
    expect(result.current).toBe(true);
    expect(observer.disconnect).toHaveBeenCalled();
  });
});
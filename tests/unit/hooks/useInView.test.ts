import { createRef } from 'react';
import { renderHook, act } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { useInView } from '@/hooks/useInView';

describe('useInView', () => {
  it('becomes true once the observed element intersects the viewport', () => {
    const element = document.createElement('div');
    const ref = createRef<HTMLDivElement>();
    ref.current = element;

    const harness = stubIntersectionObserver();

    const { result } = renderHook(() => useInView(ref, { threshold: 0.4 }));

    expect(result.current).toBe(false);
    act(() => {
      harness.emitIntersection(element);
    });
    expect(result.current).toBe(true);
    expect(harness.observer.disconnect).toHaveBeenCalled();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  function stubIntersectionObserver() {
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

    return {
      observer,
      emitIntersection(target: Element) {
        callback(
          [
            {
              isIntersecting: true,
              target,
            } as unknown as IntersectionObserverEntry,
          ],
          observer as unknown as IntersectionObserver,
        );
      },
    };
  }
});

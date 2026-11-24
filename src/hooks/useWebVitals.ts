'use client';

import { useEffect, useState } from 'react';
import type { Metric } from 'web-vitals';

export type WebVitalName = 'TTFB' | 'FCP' | 'LCP' | 'CLS' | 'INP';

export type WebVitalReadings = Partial<Record<WebVitalName, number>>;

/**
 * Collects the Core Web Vitals of the current visit. The `web-vitals` library
 * is loaded on demand so it never competes with the first paint.
 */
export function useWebVitals(): WebVitalReadings {
  const [readings, setReadings] = useState<WebVitalReadings>({});

  useEffect(() => {
    let isActive = true;

    const record = ({ name, value }: Metric) => {
      if (isActive) {
        setReadings((current) => ({ ...current, [name]: value }));
      }
    };

    void import('web-vitals').then(({ onTTFB, onFCP, onLCP, onCLS, onINP }) => {
      const options = { reportAllChanges: true };
      onTTFB(record);
      onFCP(record);
      onLCP(record, options);
      onCLS(record, options);
      onINP(record, options);
    });

    return () => {
      isActive = false;
    };
  }, []);

  return readings;
}

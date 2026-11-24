import path from 'node:path';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: { '@': path.resolve(__dirname, './src') },
  },
  test: {
    environment: 'happy-dom',
    globals: true,
    setupFiles: ['./tests/setup.ts'],
    include: ['tests/unit/**/*.{test,spec}.{ts,tsx}'],
    coverage: {
      provider: 'v8',
      include: [
        'src/lib/cn.ts',
        'src/lib/formatWebVital.ts',
        'src/lib/rating.ts',
        'src/i18n/locales.ts',
        'src/i18n/localeVariants.ts',
        'src/i18n/siblingContent.ts',
        'src/hooks/useGridColumnCount.ts',
        'src/hooks/useInView.ts',
        'src/hooks/useRotatingIndex.ts',
        'src/hooks/useStaggeredGate.ts',
        'src/hooks/useCountAnimation.ts',
        'src/components/ui/Fit.tsx',
        'src/components/ui/Label.tsx',
        'src/components/sections/hero/HeroHeadline.tsx',
        'src/config/atmosphere.ts',
      ],
      thresholds: {
        lines: 98,
        functions: 98,
        branches: 95,
        statements: 98,
      },
    },
  },
});

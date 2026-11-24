import localFont from 'next/font/local';

/*
 * Both families are Japanese typefaces. Loaded from Google Fonts they ship
 * hundreds of CJK slices, so only their Latin subsets are self-hosted here.
 */
const sans = localFont({
  src: [
    { path: './fonts/zen-kaku-gothic-new-400-latin.woff2', weight: '400' },
    { path: './fonts/zen-kaku-gothic-new-700-latin.woff2', weight: '700' },
    { path: './fonts/zen-kaku-gothic-new-900-latin.woff2', weight: '900' },
  ],
  variable: '--font-sans-face',
  display: 'swap',
});

const mono = localFont({
  src: './fonts/m-plus-1-code-variable-latin.woff2',
  weight: '100 700',
  variable: '--font-mono-face',
  display: 'swap',
  preload: false,
});

export const fontVariables = `${sans.variable} ${mono.variable}`;

import localFont from 'next/font/local';

export const serif = localFont({
  src: [
    { path: '../../node_modules/@fontsource-variable/bodoni-moda/files/bodoni-moda-latin-opsz-normal.woff2', style: 'normal', weight: '400 900' },
    { path: '../../node_modules/@fontsource-variable/bodoni-moda/files/bodoni-moda-latin-opsz-italic.woff2', style: 'italic', weight: '400 900' },
  ],
  variable: '--font-serif',
  display: 'swap',
  fallback: ['Georgia', 'serif'],
  adjustFontFallback: 'Times New Roman',
});

export const sans = localFont({
  src: [{ path: '../../node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2', style: 'normal', weight: '200 800' }],
  variable: '--font-sans',
  display: 'swap',
  fallback: ['system-ui', 'Arial', 'sans-serif'],
  adjustFontFallback: 'Arial',
});

export const fontClass = `${serif.variable} ${sans.variable}`;

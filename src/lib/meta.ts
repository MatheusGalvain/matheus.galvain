import type { Metadata, Viewport } from 'next';
import { getContent, SITE_URL, type Lang } from './content';

export function buildMetadata(lang: Lang): Metadata {
  const c = getContent(lang);
  return {
    metadataBase: new URL(SITE_URL),
    title: c.meta.title,
    description: c.meta.description,
    applicationName: 'Matheus Galvain',
    authors: [{ name: 'Matheus Galvain', url: SITE_URL }],
    creator: 'Matheus Galvain',
    alternates: {
      canonical: c.path,
      languages: { 'pt-BR': '/', en: '/en/', 'x-default': '/' },
    },
    openGraph: {
      type: 'profile',
      url: c.path,
      siteName: 'Matheus Galvain',
      title: c.meta.title,
      description: c.meta.description,
      locale: lang === 'en' ? 'en_US' : 'pt_BR',
      alternateLocale: lang === 'en' ? ['pt_BR'] : ['en_US'],
      images: [{ url: '/og.jpg', width: 1200, height: 630, alt: c.meta.ogAlt }],
    },
    twitter: { card: 'summary_large_image', title: c.meta.title, description: c.meta.description, images: ['/og.jpg'] },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large' } },
    icons: { icon: [{ url: '/favicon.ico', sizes: 'any' }, { url: '/icon.svg', type: 'image/svg+xml' }], apple: '/apple-touch-icon.png' },
    manifest: '/manifest.webmanifest',
    formatDetection: { telephone: false },
  };
}

export const viewport: Viewport = { themeColor: '#000000', colorScheme: 'dark', width: 'device-width', initialScale: 1 };

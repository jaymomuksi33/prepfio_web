import type { MetadataRoute } from 'next';

/**
 * PWA web manifest — served at /manifest.webmanifest via Next.js file convention.
 *
 * `theme_color` is the brand-cyan token in its light-mode value (oklch tokens
 * aren't accepted in manifest hex parsers, so we mirror the rendered color).
 * Browsers use it for the address bar / task switcher chrome on Android,
 * and for Apple PWAs added to the home screen.
 *
 * `background_color` is the light-mode `--background` token — matches the
 * default theme and avoids a navy splash before the app paints.
 */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Testavia — Nursing exam prep',
    short_name: 'Testavia',
    description:
      'Adaptive prep for TEAS, HESI, NCLEX-RN/PN, NP boards & CCRN — built by US-licensed RNs. Pass-guarantee included.',
    start_url: '/',
    scope: '/',
    display: 'standalone',
    orientation: 'portrait',
    theme_color: '#0f87a8',
    background_color: '#f6f8fc',
    categories: ['education', 'medical', 'productivity'],
    icons: [
      {
        src: '/icon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
      },
      {
        src: '/apple-icon.png',
        sizes: '180x180',
        type: 'image/png',
      },
      {
        src: '/icon-192.png',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'maskable',
      },
    ],
  };
}

import type { MetadataRoute } from 'next';

/**
 * PWA web manifest — served at /manifest.webmanifest via Next.js file convention.
 *
 * `theme_color` is PrepFio Blue, which browsers paint into the Android address
 * bar and task-switcher chrome. It mirrors the rendered `--primary` token;
 * manifest parsers reject the oklch() form the stylesheet stores, so the hex
 * is duplicated here deliberately rather than derived.
 *
 * `background_color` is Cloud — the light-default `--background` — so the
 * splash screen matches the first paint instead of flashing a different field.
 */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'PrepFio — Nursing exam prep',
    short_name: 'PrepFio',
    description:
      'Adaptive prep for TEAS, HESI, and NCLEX-RN/PN — built by US-licensed RNs. Pass-guarantee included.',
    start_url: '/',
    scope: '/',
    display: 'standalone',
    orientation: 'portrait',
    theme_color: '#1F5FE0',
    background_color: '#F8FAFC',
    categories: ['education', 'medical', 'productivity'],
    icons: [
      {
        src: '/icon.png',
        sizes: '512x512',
        type: 'image/png',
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
        // Distinct artwork, not a re-declaration of icon-512. Android crops a
        // maskable icon to the centre 80% safe zone, which would slice the
        // outer strokes off the P and F in the edge-to-edge tile. This variant
        // is a full-bleed PrepFio Blue field with the mark inset to 62%, so any
        // mask shape the launcher applies still lands on solid brand color.
        src: '/icon-maskable-512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'maskable',
      },
    ],
  };
}

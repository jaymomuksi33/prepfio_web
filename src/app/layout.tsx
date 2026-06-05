import type { Metadata, Viewport } from 'next';
import { Suspense } from 'react';
import { Inter, JetBrains_Mono, Fraunces } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { Toaster } from 'sonner';
import { ThemeProvider } from '@/modules/core/components/theme/theme-provider';
import { SiteHeader } from '@/modules/core/components/layout/site-header';
import { SiteFooter } from '@/modules/core/components/layout/site-footer';
import { MobileStickyCTA } from '@/modules/core/components/layout/mobile-sticky-cta';
import { TrackingScripts } from '@/modules/core/components/layout/tracking-scripts';
import { ScrollDepth } from '@/modules/core/components/tracking/scroll-depth';
import { SITE_URL, STATAMIC_PUBLIC } from '@/modules/core/lib/env';
import './globals.css';

const sans = Inter({
  subsets: ['latin'],
  variable: '--next-font-sans',
  display: 'swap',
  preload: true,
  axes: ['opsz'],
});

const display = Fraunces({
  subsets: ['latin'],
  variable: '--next-font-display',
  display: 'swap',
  preload: true,
  // Variable font — next/font requires omitting `weight` when `axes`
  // is set so the wght axis stays addressable via CSS font-weight.
  axes: ['SOFT', 'WONK', 'opsz'],
});

const mono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--next-font-mono',
  display: 'swap',
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL || 'http://localhost:4062'),
  title: {
    default: 'Testavia — Pass the NCLEX. Built by nurses who passed.',
    template: '%s · Testavia',
  },
  description:
    'Adaptive NCLEX, TEAS 7, HESI A2, and FNP boards prep, written by practicing US nurses. Real-exam fidelity, video rationales, and an honest pass prediction.',
  alternates: {
    canonical: '/',
    types: {
      'application/feed+json': '/feed.json',
    },
  },
  openGraph: {
    type: 'website',
    siteName: 'Testavia',
  },
  twitter: {
    card: 'summary_large_image',
  },
  // No `icons` block here — Next.js auto-generates <link rel="icon"> and
  // <link rel="apple-touch-icon"> from the file conventions in src/app/:
  //   icon.svg         → /icon (theme-aware SVG, primary favicon)
  //   apple-icon.png   → /apple-icon (180×180, iOS home screen)
  //   favicon.ico      → /favicon.ico (legacy fallback)
  //   manifest.ts      → /manifest.webmanifest (PWA + Android icons)
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f6f8fc' },
    { media: '(prefers-color-scheme: dark)', color: '#07101c' },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${sans.variable} ${display.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/*
          Early-connect to the Statamic origin (GraphQL + image/asset host) so
          the TLS handshake is already warm when the LCP image request fires.
          dns-prefetch is the no-handshake fallback for browsers that ignore
          preconnect; GTM is only ever dns-prefetched since it loads late.
        */}
        {STATAMIC_PUBLIC ? (
          <>
            <link rel="preconnect" href={STATAMIC_PUBLIC} crossOrigin="anonymous" />
            <link rel="dns-prefetch" href={STATAMIC_PUBLIC} />
          </>
        ) : null}
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
      </head>
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <a href="#main" className="skip-to-content">
            Skip to content
          </a>

          <Suspense fallback={null}>
            <SiteHeader />
          </Suspense>

          <main id="main" className="relative z-[1]">
            {children}
          </main>

          <Suspense fallback={null}>
            <SiteFooter />
          </Suspense>

          <MobileStickyCTA />
          <Toaster position="top-center" richColors closeButton />
        </ThemeProvider>

        <SpeedInsights />
        <Analytics />

        <Suspense fallback={null}>
          <TrackingScripts />
        </Suspense>
        <ScrollDepth />
      </body>
    </html>
  );
}

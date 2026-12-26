import { rootMetadata } from '@/modules/seo/lib/root-metadata';
import type { Metadata, Viewport } from 'next';
import { Suspense } from 'react';
import { Inter, JetBrains_Mono, Manrope } from 'next/font/google';
import { Toaster } from 'sonner';
import { ThemeProvider } from '@/modules/core/components/theme/theme-provider';
import { SiteHeader } from '@/modules/core/components/layout/site-header';
import { SiteFooter } from '@/modules/core/components/layout/site-footer';
import { MobileStickyCTA } from '@/modules/core/components/layout/mobile-sticky-cta';
import { TrackingScripts } from '@/modules/core/components/layout/tracking-scripts';
import { ScrollDepth } from '@/modules/core/components/tracking/scroll-depth';
import './globals.css';

const sans = Inter({
  subsets: ['latin'],
  variable: '--next-font-sans',
  display: 'swap',
  preload: true,
  axes: ['opsz'],
});

// Manrope carries headlines and branding per the PrepFio identity system.
// Variable font: `weight` is omitted so the wght axis (200-800) stays
// addressable from CSS, which is what lets .display-h1 ask for 700 and the
// wordmark for 800 off one download.
const display = Manrope({
  subsets: ['latin'],
  variable: '--next-font-display',
  display: 'swap',
  preload: true,
});

const mono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--next-font-mono',
  display: 'swap',
  preload: false,
});

/**
 * Site-wide metadata. Next adds the icon links from the files in `src/app/` (icon.png, apple-icon.png, favicon.ico)
 * and the manifest from manifest.ts.
 */
export async function generateMetadata(): Promise<Metadata> {
  return rootMetadata();
}

export const viewport: Viewport = {
  themeColor: '#F8FAFC',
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
          No preconnect to the CMS. The browser never talks to it: every image
          is optimised server-side and served from /_next/image on this origin,
          and every CMS read happens in a Server Component. The tags that used
          to be here therefore cost a TCP+TLS handshake to a host that is never
          used — and printed the CMS hostname into the HTML of every page,
          which is the one thing the proxy architecture exists to prevent.
          Verified against the prerendered output: after removal the CMS
          origin appears nowhere in the HTML or the client bundle.
        */}
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
      </head>
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          // The approved design is light only and carries no theme switch, so no visitor can be left in dark.
          forcedTheme="light"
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

        <Suspense fallback={null}>
          <TrackingScripts />
        </Suspense>
        <ScrollDepth />
      </body>
    </html>
  );
}

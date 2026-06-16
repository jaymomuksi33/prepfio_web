import { createRequire } from 'node:module';
import type { NextConfig } from 'next';

const requireFrom = createRequire(import.meta.url);

// --- Distributed cache handler ---------------------------------------------
// On multi-instance App Hosting, Next's built-in "use cache" handler keeps tag-
// invalidation state per-process, so revalidateTag() only reaches the instance
// that caught the webhook. Opt into the Redis-coordinated handler ONLY when
// REDIS_URL is configured — without it, Next's battle-tested default is used and
// nothing changes. See cache-handlers/redis-cache-handler.cjs and
// /var/www/docs/nextjs-firebase-cache-invalidation.md.
const cacheHandlers = process.env.REDIS_URL
  ? { default: requireFrom.resolve('./cache-handlers/redis-cache-handler.cjs') }
  : undefined;

// --- Security headers -------------------------------------------------------
// Origins come from env (the single source) and FAIL HARD when a required one
// is missing — no hardcoded-domain fallbacks to silently mask misconfiguration.
// The CSP is ENFORCED IN PRODUCTION ONLY: `next dev` needs 'unsafe-eval' for
// HMR/React-Refresh that prod doesn't, so gating avoids weakening the prod
// policy just to satisfy dev.
const isProd = process.env.NODE_ENV === 'production';

/** Resolve a required env URL to its origin, or fail the build loudly. */
function requiredOrigin(envKey: string): string {
  const raw = process.env[envKey];
  if (!raw) {
    throw new Error(
      `[next.config] Required env ${envKey} is not set — refusing to build with an unknown origin.`,
    );
  }
  return new URL(raw).origin;
}

// Allowed remote image hosts — the single source for BOTH next/image and the
// CSP `img-src` below, so the two can't drift.
const imageRemotePatterns = [
  { protocol: 'https', hostname: 'cdn.testavia.com' },
  { protocol: 'https', hostname: 'cms.testavia.com' },
  { protocol: 'http', hostname: 'testavia-cms-app.test' },
  { protocol: 'https', hostname: 'testavia-cms-app.test' },
] satisfies { protocol: 'http' | 'https'; hostname: string }[];
const imageOrigins = Array.from(
  new Set(imageRemotePatterns.map((pattern) => `${pattern.protocol}://${pattern.hostname}`)),
).join(' ');

const statamicOrigin = requiredOrigin('NEXT_PUBLIC_STATAMIC_BASE');

// Canonical public origin (apex). Single source for host-canonicalization
// redirects below; fails the build loudly if NEXT_PUBLIC_SITE_URL is unset.
const siteOrigin = requiredOrigin('NEXT_PUBLIC_SITE_URL');

// Fixed third-party service endpoints (universal hosts, not our infrastructure).
const gtm = 'https://www.googletagmanager.com';
const googleAnalytics = 'https://*.google-analytics.com https://*.analytics.google.com';
const facebook = { script: 'https://connect.facebook.net', img: 'https://www.facebook.com' };
// Course walkthrough videos are embedded as YouTube iframes (hero.heroVideoUrl).
const youtube = 'https://www.youtube.com https://www.youtube-nocookie.com';

const contentSecurityPolicy = [
  `default-src 'self'`,
  `base-uri 'self'`,
  `object-src 'none'`,
  `frame-ancestors 'none'`,
  `form-action 'self' ${statamicOrigin}`,
  // GTM + inline JSON-LD/dataLayer need 'unsafe-inline'; no 'unsafe-eval' in prod.
  `script-src 'self' 'unsafe-inline' ${gtm} ${facebook.script} https://*.google-analytics.com`,
  `style-src 'self' 'unsafe-inline'`,
  `img-src 'self' data: blob: ${imageOrigins} ${gtm} https://*.google-analytics.com ${facebook.img}`,
  `font-src 'self' data:`,
  `connect-src 'self' ${statamicOrigin} ${gtm} ${googleAnalytics} ${facebook.script}`,
  `frame-src ${gtm} ${youtube}`,
  `upgrade-insecure-requests`,
]
  .join('; ')
  .replace(/\s+/g, ' ')
  .trim();

// Disable powerful browser features this marketing site never uses.
const permissionsPolicy =
  'accelerometer=(), camera=(), geolocation=(), gyroscope=(), microphone=(), payment=(), usb=()';

const nextConfig: NextConfig = {
  // Dev build dir: next dev uses .next-dev via NEXT_DIST_DIR so it does not
  // clobber the .next that pm2 (next start) serves. See /var/www/README.md.
  distDir: process.env.NEXT_DIST_DIR || '.next',
  // `redis` is required at runtime by the cache handler, not bundled.
  serverExternalPackages: ['redis'],

  // Redis-coordinated "use cache" handler — only when REDIS_URL is set (see above).
  ...(cacheHandlers ? { cacheHandlers } : {}),

  compiler: {
    removeConsole:
      process.env.NODE_ENV === 'production'
        ? { exclude: ['error', 'warn'] }
        : false,
  },

  productionBrowserSourceMaps: false,
  compress: true,

  images: {
    remotePatterns: imageRemotePatterns,
    deviceSizes: [320, 480, 640, 768, 1024, 1280, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 192, 256, 320, 384, 512],
    formats: ['image/avif', 'image/webp'],
    qualities: [75, 80, 90],
    minimumCacheTTL: 31536000,
  },

  cacheComponents: true,

  experimental: {
    serverActions: { bodySizeLimit: '10mb' },
    inlineCss: true,
    webVitalsAttribution: ['FCP', 'LCP', 'CLS', 'TTFB', 'INP'],
  },

  allowedDevOrigins: ['http://localhost:4062', 'http://testavia-cms-web.test'],

  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-DNS-Prefetch-Control', value: 'on' },
          { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: permissionsPolicy },
          ...(isProd ? [{ key: 'Content-Security-Policy', value: contentSecurityPolicy }] : []),
        ],
      },
      {
        source: '/_next/image/:path*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
      },
      {
        source: '/_next/static/:path*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
      },
    ];
  },

  async redirects() {
    return [
      { source: '/exams', destination: '/courses', permanent: true },
      { source: '/exams/nclex', destination: '/nclex', permanent: true },
      { source: '/exams/nclex/rn', destination: '/nclex-rn', permanent: true },
      { source: '/exams/nclex/pn', destination: '/nclex-pn', permanent: true },
      { source: '/exams/teas', destination: '/pre-nursing/teas-7', permanent: true },
      { source: '/exams/hesi', destination: '/pre-nursing', permanent: true },
      { source: '/exams/hesi/a2', destination: '/pre-nursing/hesi-a2', permanent: true },
      { source: '/exams/hesi/exit', destination: '/nursing-school', permanent: true },
      { source: '/exams/ccrn', destination: '/ccrn', permanent: true },
      { source: '/exams/fnp', destination: '/nurse-practitioner/fnp', permanent: true },
      { source: '/exams/fnp/aanp', destination: '/nurse-practitioner/fnp', permanent: true },
      { source: '/exams/fnp/ancc', destination: '/nurse-practitioner/fnp', permanent: true },
      { source: '/exams/agnp', destination: '/nurse-practitioner/agnp', permanent: true },
      { source: '/exams/pmhnp', destination: '/nurse-practitioner/pmhnp', permanent: true },
      // Legacy testavia.com marketing paths (bare slugs) per the "CTA Button
      // Mapping: Legacy → Preview" doc. The old nav/footer linked these and they
      // 404 in the new app, so 301 them to their current equivalents. (/nclex
      // already exists as the hub route, so it needs no redirect.)
      { source: '/teas', destination: '/pre-nursing/teas-7', permanent: true },
      { source: '/nursing', destination: '/nursing-school', permanent: true },
      // Host canonicalization → the apex (NEXT_PUBLIC_SITE_URL). The App Hosting
      // default origin (*.hosted.app) and www both serve this same app and can't
      // be 301'd at the DNS layer, so consolidate them here for SEO. Apex itself
      // never matches these `has` rules, so there's no redirect loop.
      // NOTE: deploy ONLY after testavia.com resolves + serves, or these bounce
      // the working preview URL to a domain that doesn't exist yet.
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.testavia.com' }],
        destination: `${siteOrigin}/:path*`,
        permanent: true,
      },
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'preview.testavia.com' }],
        destination: `${siteOrigin}/:path*`,
        permanent: true,
      },
      {
        source: '/:path*',
        has: [
          {
            type: 'host',
            value: 'testavia-cms-web--project-ad10d141-25fa-4afd-a37.us-east4.hosted.app',
          },
        ],
        destination: `${siteOrigin}/:path*`,
        permanent: true,
      },
    ];
  },
};

export default nextConfig;

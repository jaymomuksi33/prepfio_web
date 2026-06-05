import type { NextConfig } from 'next';

// --- Security headers -------------------------------------------------------
// Origins the site legitimately loads from, derived from the same env the rest
// of the app uses (single source). The CSP is ENFORCED IN PRODUCTION ONLY —
// `next dev` needs 'unsafe-eval' for HMR/React-Refresh that prod doesn't, so
// gating avoids weakening the prod policy just to satisfy dev.
const isProd = process.env.NODE_ENV === 'production';
const statamicOrigin = (process.env.NEXT_PUBLIC_STATAMIC_BASE || '').replace(/\/$/, '');
const signupOrigin = (() => {
  try {
    return new URL(process.env.NEXT_PUBLIC_SIGNUP_URL || 'https://app.testavia.com').origin;
  } catch {
    return 'https://app.testavia.com';
  }
})();
const gtm = 'https://www.googletagmanager.com';
const ga = 'https://*.google-analytics.com https://*.analytics.google.com';

const contentSecurityPolicy = [
  `default-src 'self'`,
  `base-uri 'self'`,
  `object-src 'none'`,
  `frame-ancestors 'none'`,
  `form-action 'self' ${signupOrigin} ${statamicOrigin}`,
  // GTM + inline JSON-LD/dataLayer need 'unsafe-inline'; no 'unsafe-eval' in prod.
  `script-src 'self' 'unsafe-inline' ${gtm} https://connect.facebook.net https://*.google-analytics.com`,
  `style-src 'self' 'unsafe-inline'`,
  `img-src 'self' data: blob: ${statamicOrigin} https://cdn.testavia.com https://cms.testavia.com ${gtm} https://*.google-analytics.com https://www.facebook.com`,
  `font-src 'self' data:`,
  `connect-src 'self' ${statamicOrigin} ${gtm} ${ga} https://connect.facebook.net`,
  `frame-src ${gtm}`,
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
  serverExternalPackages: [],

  compiler: {
    removeConsole:
      process.env.NODE_ENV === 'production'
        ? { exclude: ['error', 'warn'] }
        : false,
  },

  productionBrowserSourceMaps: false,
  compress: true,

  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'cdn.testavia.com' },
      { protocol: 'https', hostname: 'cms.testavia.com' },
      { protocol: 'http', hostname: 'testavia-cms-app.test' },
      { protocol: 'https', hostname: 'testavia-cms-app.test' },
    ],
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
    ];
  },
};

export default nextConfig;

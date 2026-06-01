import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/modules/core/lib/env';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        // /blog/banner-kits is an internal editorial reference + deploy
        // smoke-test (rendered with fixtures), not public content — also
        // noindex'd at the page level.
        disallow: ['/api/', '/blog/banner-kits'],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}

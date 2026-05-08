import type { Metadata } from 'next';
import { SITE_URL } from '@/modules/core/lib/env';

interface BuildMetadataOptions {
  title?: string;
  description?: string;
  path?: string;
  ogImage?: string;
  noIndex?: boolean;
  type?: 'website' | 'article';
  publishedTime?: string;
  authors?: readonly string[];
}

const SITE_NAME = 'NurseAce';

export function buildMetadata({
  title,
  description,
  path,
  ogImage,
  noIndex = false,
  type = 'website',
  publishedTime,
  authors,
}: BuildMetadataOptions): Metadata {
  const url = path ? `${SITE_URL || ''}${path.startsWith('/') ? path : `/${path}`}` : SITE_URL;
  const resolvedOgImage = ogImage ?? '/og/default.png';

  return {
    title,
    description,
    alternates: path ? { canonical: path } : undefined,
    robots: noIndex ? { index: false, follow: false } : undefined,
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      type,
      ...(type === 'article' && publishedTime ? { publishedTime } : {}),
      ...(type === 'article' && authors ? { authors: authors.slice() } : {}),
      images: resolvedOgImage ? [{ url: resolvedOgImage }] : undefined,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: resolvedOgImage ? [resolvedOgImage] : undefined,
    },
  };
}

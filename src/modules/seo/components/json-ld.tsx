import type { Faq } from '@/modules/faqs/types';
import type { SiteGlobals } from '@/modules/globals/types';
import { SITE_URL } from '@/modules/core/lib/env';

function JsonLdScript({ schema }: { schema: object }) {
  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function OrganizationJsonLd({ brand }: { brand: SiteGlobals['brand'] }) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: brand.name,
    url: SITE_URL,
    email: brand.contactEmail,
    description: brand.tagline,
  };
  return <JsonLdScript schema={schema} />;
}

export function FaqJsonLd({ faqs }: { faqs: readonly Faq[] }) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.answer,
      },
    })),
  };
  return <JsonLdScript schema={schema} />;
}

interface ArticleJsonLdProps {
  title: string;
  description: string;
  url: string;
  publishedAt: string;
  authorName: string;
  image?: string;
}

export function ArticleJsonLd({
  title,
  description,
  url,
  publishedAt,
  authorName,
  image,
}: ArticleJsonLdProps) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: title,
    description,
    datePublished: publishedAt,
    author: { '@type': 'Person', name: authorName },
    image,
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
  };
  return <JsonLdScript schema={schema} />;
}

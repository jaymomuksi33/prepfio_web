import type { Faq } from '@/modules/faqs/types';
import type { SiteGlobals } from '@/modules/globals/types';
import type { Course } from '@/modules/courses/types';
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

export function CourseJsonLd({ course, path }: { course: Course; path: string }) {
  const allPrices = course.pricingTiers
    .flatMap((t) => Object.values(t.prices).map((p) => p?.sale))
    .filter((p): p is number => typeof p === 'number');

  const lowPrice = allPrices.length > 0 ? Math.min(...allPrices) : undefined;
  const highPrice = allPrices.length > 0 ? Math.max(...allPrices) : undefined;

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: course.title,
    description: course.metaDescription,
    url: `${SITE_URL}${path}`,
    provider: {
      '@type': 'Organization',
      name: 'NurseAce',
      url: SITE_URL,
    },
    educationalLevel: 'Professional certification preparation',
    teaches: course.hero.h1,
    ...(lowPrice !== undefined && highPrice !== undefined
      ? {
          offers: {
            '@type': 'AggregateOffer',
            priceCurrency: 'USD',
            lowPrice,
            highPrice,
            offerCount: course.pricingTiers.length,
            availability: 'https://schema.org/InStock',
          },
        }
      : {}),
    hasCourseInstance: course.pricingTiers.map((t) => ({
      '@type': 'CourseInstance',
      name: t.name,
      courseMode: 'online',
      description: t.description,
    })),
  };
  return <JsonLdScript schema={schema} />;
}

export function BreadcrumbJsonLd({
  items,
}: {
  items: readonly { name: string; path: string }[];
}) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: `${SITE_URL}${it.path}`,
    })),
  };
  return <JsonLdScript schema={schema} />;
}

/**
 * Variant of FaqJsonLd that accepts course-shaped FAQs (question/answer fields
 * are the same as the existing Faq type, just kept under a different module).
 */
export function CourseFaqJsonLd({
  items,
}: {
  items: readonly { question: string; answer: string }[];
}) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((f) => ({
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

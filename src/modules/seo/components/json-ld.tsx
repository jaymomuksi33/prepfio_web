import type { OrganizationInfo, SiteGlobals } from '@/modules/globals/types';
import type { Course } from '@/modules/courses/types';
import type { Author } from '@/modules/blog/types';
import { SITE_URL } from '@/modules/core/lib/env';
import {
  SITE_NAME,
  SITE_LANGUAGE,
  ARTICLE_SUMMARY_ANCHOR_ID,
  absoluteUrl,
} from '@/modules/seo/lib/site';

/** Stable entity ids so publisher/provider references resolve to one entity. */
const ORG_ID = `${SITE_URL}/#organization`;
/** Fallback logo (≥112×112, per Google) when the CP organization_logo is unset. */
const DEFAULT_LOGO_URL = `${SITE_URL}/icon-512.png`;

function JsonLdScript({ schema }: { schema: object }) {
  // Escape `<` so a CMS-authored string containing `</script>` cannot break out
  // of the script element (JSON-LD XSS hardening). `<` is valid JSON and
  // parses back to `<`, so consumers are unaffected.
  const json = JSON.stringify(schema).replace(/</g, '\\u003c');
  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />
  );
}

function orgLogoUrl(org?: OrganizationInfo): string {
  return absoluteUrl(org?.logo) ?? DEFAULT_LOGO_URL;
}

/**
 * Compact Organization reference for publisher/provider slots. Carries the
 * stable `@id` (so it unifies with the full Organization node emitted on the
 * home page) plus name + logo so the reference is useful standalone.
 */
function organizationRef(org?: OrganizationInfo) {
  return {
    '@type': 'Organization',
    '@id': ORG_ID,
    name: org?.name || SITE_NAME,
    logo: { '@type': 'ImageObject', url: orgLogoUrl(org) },
  };
}

/** Full Organization node (logo, sameAs, address, contact) — the brand entity. */
function buildOrganization(org: OrganizationInfo) {
  return {
    '@type': 'Organization',
    '@id': ORG_ID,
    name: org.name || SITE_NAME,
    url: SITE_URL,
    logo: { '@type': 'ImageObject', url: orgLogoUrl(org) },
    ...(org.email ? { email: org.email } : {}),
    ...(org.phone ? { telephone: org.phone } : {}),
    ...(org.address ? { address: org.address } : {}),
    ...(org.sameAs.length > 0 ? { sameAs: org.sameAs.slice() } : {}),
  };
}

export function OrganizationJsonLd({ org }: { org: OrganizationInfo }) {
  return (
    <JsonLdScript schema={{ '@context': 'https://schema.org', ...buildOrganization(org) }} />
  );
}

/**
 * WebSite node — pairs with Organization so search engines can associate the
 * site with its publishing entity. Emit once, on the home page.
 */
export function WebSiteJsonLd({ brand }: { brand: SiteGlobals['brand'] }) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: brand.name,
    url: SITE_URL,
    description: brand.tagline,
    inLanguage: SITE_LANGUAGE,
    publisher: organizationRef(),
  };
  return <JsonLdScript schema={schema} />;
}

/**
 * ProfilePage + Person for an author archive — an E-E-A-T signal that names the
 * human behind the content and links their professional profiles.
 */
export function AuthorProfileJsonLd({
  author,
  path,
}: {
  author: Author;
  path: string;
}) {
  const url = `${SITE_URL}${path}`;
  const person = {
    '@type': 'Person',
    name: author.name,
    url,
    jobTitle: author.role,
    description: author.bio,
    ...(author.avatarSrc ? { image: absoluteUrl(author.avatarSrc) } : {}),
    ...(author.linkedinUrl ? { sameAs: [author.linkedinUrl] } : {}),
    worksFor: organizationRef(),
  };
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    inLanguage: SITE_LANGUAGE,
    mainEntity: person,
  };
  return <JsonLdScript schema={schema} />;
}

interface ArticleJsonLdProps {
  title: string;
  description: string;
  url: string;
  publishedAt: string;
  authorName: string;
  /** Site-relative path to the author archive → schema.org author.url. */
  authorPath?: string;
  image?: string;
  /** CMS `last_modified` → schema.org dateModified. Omitted when absent. */
  modifiedAt?: string;
  /** CMS `schema_type`. Defaults to Article. */
  schemaType?: 'Article' | 'BlogPosting' | 'NewsArticle';
  /** Section/category the article belongs to → schema.org articleSection. */
  articleSection?: string;
  /** Medical/editorial reviewer names → schema.org reviewedBy (E-E-A-T). */
  reviewerNames?: readonly string[];
}

export function ArticleJsonLd({
  title,
  description,
  url,
  publishedAt,
  authorName,
  authorPath,
  image,
  modifiedAt,
  schemaType = 'Article',
  articleSection,
  reviewerNames,
}: ArticleJsonLdProps) {
  const imageUrl = absoluteUrl(image);
  const schema = {
    '@context': 'https://schema.org',
    '@type': schemaType,
    headline: title,
    description,
    datePublished: publishedAt,
    ...(modifiedAt ? { dateModified: modifiedAt } : {}),
    author: {
      '@type': 'Person',
      name: authorName,
      ...(authorPath ? { url: `${SITE_URL}${authorPath}` } : {}),
    },
    publisher: organizationRef(),
    ...(articleSection ? { articleSection } : {}),
    ...(imageUrl ? { image: imageUrl } : {}),
    ...(reviewerNames && reviewerNames.length > 0
      ? { reviewedBy: reviewerNames.map((name) => ({ '@type': 'Person', name })) }
      : {}),
    inLanguage: SITE_LANGUAGE,
    // Tells voice assistants / LLM summarizers which DOM nodes hold the
    // citable TL;DR: the headline and the lead paragraph (`#post-summary` in
    // the post hero). LLMs quote this section verbatim in summary answers.
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector: ['h1', `#${ARTICLE_SUMMARY_ANCHOR_ID}`],
    },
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
    provider: organizationRef(),
    inLanguage: SITE_LANGUAGE,
    educationalLevel: 'Professional certification preparation',
    teaches: course.hero.h1,
    ...(course.seo?.lastModified ? { dateModified: course.seo.lastModified } : {}),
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

/**
 * CollectionPage for an archive/listing (e.g. a blog category) — tells crawlers
 * the page is a curated collection rather than a standalone article.
 */
export function CollectionPageJsonLd({
  name,
  description,
  path,
}: {
  name: string;
  description?: string;
  path: string;
}) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name,
    ...(description ? { description } : {}),
    inLanguage: SITE_LANGUAGE,
    url: `${SITE_URL}${path}`,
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

/** The questions a page answers, for the answer boxes of search engines. */
export function FaqJsonLd({ questions }: { questions: readonly { question: string; answer: string }[] }) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: questions.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };
  return <JsonLdScript schema={schema} />;
}

/** The course an exam page sells, with the offers on sale for it. */
export function ExamCourseJsonLd({
  name,
  description,
  path,
  offers,
}: {
  name: string;
  description: string;
  path: string;
  offers: readonly { name: string; price: string; url: string }[];
}) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name,
    description,
    url: `${SITE_URL}${path}`,
    inLanguage: SITE_LANGUAGE,
    provider: organizationRef(),
    ...(offers.length > 0
      ? {
          offers: offers.map((offer) => ({
            '@type': 'Offer',
            category: 'Paid',
            name: offer.name,
            price: offer.price.replace(/[^0-9.]/g, ''),
            priceCurrency: 'USD',
            url: offer.url,
          })),
        }
      : {}),
  };
  return <JsonLdScript schema={schema} />;
}

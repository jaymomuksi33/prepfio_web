import { CourseStickyCtaBar } from './course-sticky-cta-bar';
import { CourseExitIntentPopup } from './course-exit-intent-popup';
import { CourseProactiveChatTrigger } from './course-proactive-chat-trigger';
import {
  BreadcrumbJsonLd,
  CourseJsonLd,
  CourseFaqJsonLd,
} from '@/modules/seo/components/json-ld';
import type { Course } from '@/modules/courses/types';

interface CoursePageEphemeraProps {
  course: Course;
  /** Path of the current page, e.g. `/exams/nclex/rn` or `/exams/fnp`. */
  path: string;
  /** Breadcrumb chain shown to crawlers — Home is automatically prepended. */
  breadcrumbs: readonly { name: string; path: string }[];
}

/**
 * Bundles the page-wide bits every course page needs:
 *  - Sticky CTA bar
 *  - Exit-intent popup
 *  - Proactive chat trigger
 *  - JSON-LD: Course, FAQPage, Breadcrumb
 */
export function CoursePageEphemera({
  course,
  path,
  breadcrumbs,
}: CoursePageEphemeraProps) {
  // Pick the most popular tier (or first) for the sticky bar.
  const featured =
    course.pricingTiers.find((t) => t.badge === 'Most Popular') ??
    course.pricingTiers.find((t) => t.badge === 'Recommended') ??
    course.pricingTiers[0];

  const fullBreadcrumbs = [{ name: 'Home', path: '/' }, ...breadcrumbs];
  // CMS `enable_structured_data` toggle — default on; only an explicit false hides it.
  const structuredData = course.seo?.structuredDataEnabled !== false;

  return (
    <>
      {structuredData ? (
        <>
          <CourseJsonLd course={course} path={path} />
          <CourseFaqJsonLd items={course.faq} />
          <BreadcrumbJsonLd items={fullBreadcrumbs} />
        </>
      ) : null}

      {featured ? (
        <CourseStickyCtaBar courseTitle={course.title} recommendedTier={featured} />
      ) : null}
      <CourseExitIntentPopup courseSlug={course.slug} offer={course.exitIntent} />
      <CourseProactiveChatTrigger courseTitle={course.title} />
    </>
  );
}

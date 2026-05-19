import {
  BreadcrumbJsonLd,
  CourseJsonLd,
  CourseFaqJsonLd,
} from '@/modules/seo/components/json-ld';
import type { Course } from '@/modules/courses/types';

interface ExamPageEphemeraProps {
  readonly course: Course;
  /** Full path of the current page, e.g. `/exams/nclex/rn`. */
  readonly path: string;
  /** Breadcrumb chain shown to crawlers — Home is automatically prepended. */
  readonly breadcrumbs: readonly { name: string; path: string }[];
}

/**
 * JSON-LD payload only — Course, FAQPage, Breadcrumb. Drops the sticky CTA bar,
 * exit-intent popup, and proactive chat that `CoursePageEphemera` includes.
 * Per the "not a landing page" framing: exam-info pages don't need landing-page
 * conversion mechanics; the inline `FinalCta` + signup triggers handle the soft
 * close.
 */
export function ExamPageEphemera({ course, path, breadcrumbs }: ExamPageEphemeraProps) {
  const fullBreadcrumbs = [{ name: 'Home', path: '/' }, ...breadcrumbs];

  return (
    <>
      <CourseJsonLd course={course} path={path} />
      <CourseFaqJsonLd items={course.faq} />
      <BreadcrumbJsonLd items={fullBreadcrumbs} />
    </>
  );
}

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { Metadata } from 'next';
import { fetchAllCourses } from '@/modules/courses/lib/api-client';
import { fetchPageSeo } from '@/modules/pages/lib/api-client';
import { buildMetadata } from '@/modules/seo/lib/metadata';
import { courseHref } from '@/modules/core/lib/routes';
import { BreadcrumbJsonLd } from '@/modules/seo/components/json-ld';
import { CourseBadge } from '@/modules/courses/components/ui/course-badge';

export async function generateMetadata(): Promise<Metadata> {
  const seo = await fetchPageSeo('courses-index');
  return buildMetadata({ title: seo.title, description: seo.description, path: '/courses' });
}

export default async function CoursesIndexPage() {
  const courses = await fetchAllCourses();
  // Top-level courses only (sub-products are linked from their parent).
  const topLevel = courses.filter((c) => c.parentSlug === null);

  return (
    <>
      <BreadcrumbJsonLd items={[{ name: 'Home', path: '/' }, { name: 'Courses', path: '/courses' }]} />

      <section className="relative isolate overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            background:
              'radial-gradient(80% 60% at 0% 0%, color-mix(in oklch, var(--accent-soft) 70%, transparent), transparent), radial-gradient(60% 70% at 100% 30%, color-mix(in oklch, var(--bg-deep) 75%, transparent), transparent)',
          }}
        />
        <div className="container space-y-7 pb-12 pt-14 md:pt-20">
          <span className="eyebrow">Every program. One place.</span>
          <h1 className="display-h1 max-w-[18ch]">
            Find your <span className="display-accent">Testavia</span> prep.
          </h1>
          <p className="lead">
            Whatever you&apos;re sitting — TEAS, HESI, or NCLEX — we have a
            specialty-specific program with the same Triple Pass Guarantee.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {topLevel.map((c) => {
              const lowestPrice = c.pricingTiers
                .flatMap((t) => Object.values(t.prices).map((p) => p?.sale))
                .filter((p): p is number => typeof p === 'number')
                .sort((a, b) => a - b)[0];

              return (
                <li key={c.id}>
                  <Link
                    href={courseHref(c.slug)}
                    className="group flex h-full flex-col gap-5 rounded-3xl border border-border bg-card p-7 shadow-sm transition-all hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-md"
                  >
                    <div className="flex items-center gap-2">
                      <CourseBadge variant="neutral">
                        {c.hero.eyebrow ? c.hero.eyebrow.split(' · ')[0] : c.title.split(' ')[0]}
                      </CourseBadge>
                      {c.statsStrip[0]?.emphasis ? (
                        <span className="font-mono text-[0.75rem] uppercase tracking-widest text-accent">
                          {c.statsStrip[0].value} {c.statsStrip[0].label}
                        </span>
                      ) : null}
                    </div>
                    <div>
                      <h2 className="font-display text-2xl tracking-tight">
                        {c.hero.h1}{' '}
                        {c.hero.h1Accent ? (
                          <span className="text-accent">{c.hero.h1Accent}</span>
                        ) : null}
                      </h2>
                      <p className="mt-2 text-sm text-ink-soft">{c.metaDescription}</p>
                    </div>
                    <div className="mt-auto flex items-center justify-between border-t border-border/60 pt-5">
                      <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                        From{' '}
                        <span className="font-display text-xl text-foreground">
                          ${lowestPrice ?? '—'}
                        </span>
                      </span>
                      <span className="inline-flex items-center gap-1 text-sm font-semibold text-accent transition-colors group-hover:underline">
                        Open
                        <ArrowRight size={14} aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </>
  );
}

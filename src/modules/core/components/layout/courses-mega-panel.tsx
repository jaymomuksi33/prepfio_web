'use client';

import { isHiddenPage } from '@/modules/core/lib/hidden-pages';
import Link from 'next/link';
import {
  Activity,
  ArrowUpRight,
  Award,
  BookOpenText,
  ChevronDown,
  GraduationCap,
  HeartPulse,
  Stethoscope,
} from 'lucide-react';
import { Accordion as BaseAccordion } from '@base-ui/react/accordion';
import { cn } from '@/modules/core/lib/cn';
import { routes } from '@/modules/core/lib/routes';
import type { CourseMenuFeatured, CourseMenuGroup } from '@/modules/globals/types';

/**
 * Renders the icon for a course group from the CP `icon` select key. Explicit
 * JSX per case (rather than a `const Icon = map[key]` indirection) keeps the
 * React Compiler's static-components rule happy and mirrors the icon handling
 * in `hero.tsx`. The CP field is a bounded select, so unknown keys only happen
 * if an option is retired — they fall back to the book glyph.
 */
function GroupIcon({ name, size }: { readonly name: string; readonly size: number }) {
  switch (name) {
    case 'activity':
      return <Activity size={size} aria-hidden="true" />;
    case 'stethoscope':
      return <Stethoscope size={size} aria-hidden="true" />;
    case 'award':
      return <Award size={size} aria-hidden="true" />;
    case 'graduation':
      return <GraduationCap size={size} aria-hidden="true" />;
    case 'heart':
      return <HeartPulse size={size} aria-hidden="true" />;
    default:
      return <BookOpenText size={size} aria-hidden="true" />;
  }
}

interface CoursesMegaPanelProps {
  readonly groups: readonly CourseMenuGroup[];
  readonly featured: CourseMenuFeatured;
  /** Called after any link inside is activated — used by the mobile drawer to close itself. */
  onLinkClick?: () => void;
  variant?: 'desktop' | 'mobile';
}

export function CoursesMegaPanel({ groups, featured, onLinkClick, variant = 'desktop' }: CoursesMegaPanelProps) {
  if (variant === 'mobile') {
    return <MobilePanel groups={groups} featured={featured} onLinkClick={onLinkClick} />;
  }
  return <DesktopPanel groups={groups} featured={featured} onLinkClick={onLinkClick} />;
}

/* ------------------------------------------------------------------ */
/* Desktop                                                             */
/* ------------------------------------------------------------------ */

function DesktopPanel({
  groups,
  featured,
  onLinkClick,
}: {
  groups: readonly CourseMenuGroup[];
  featured: CourseMenuFeatured;
  onLinkClick?: () => void;
}) {
  return (
    <div className="grid w-[min(980px,92vw)] gap-6 p-6 md:grid-cols-[minmax(220px,260px)_minmax(0,1fr)]">
      <FeaturedCard featured={featured} onLinkClick={onLinkClick} />

      <div className="grid gap-x-6 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
        {groups.map((group) => (
          <GroupSection
            key={group.label}
            group={group}
            onLinkClick={onLinkClick}
            variant="desktop"
          />
        ))}

        {isHiddenPage(routes.courses) ? null : (
          <Link
            href={routes.courses}
            onClick={onLinkClick}
            className="group col-span-full flex items-center justify-between gap-3 rounded-2xl border border-border bg-card px-4 py-3 text-sm font-medium transition-colors hover:border-accent/40"
          >
            <span>See every PrepFio program in one place</span>
            <span className="inline-flex shrink-0 items-center gap-1 text-accent">
              All courses
              <ArrowUpRight
                size={14}
                className="transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </span>
          </Link>
        )}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Mobile                                                              */
/* ------------------------------------------------------------------ */

function MobilePanel({
  groups,
  featured,
  onLinkClick,
}: {
  groups: readonly CourseMenuGroup[];
  featured: CourseMenuFeatured;
  onLinkClick?: () => void;
}) {
  return (
    <div className="flex flex-col gap-1 px-2 pb-2">
      {/* Flagship featured card — stays visible above the accordion. */}
      <Link
        href={featured.href}
        onClick={onLinkClick}
        className="group relative my-2 mx-2 overflow-hidden rounded-2xl border border-accent/30 bg-gradient-to-br from-accent-soft/60 to-bg-deep p-5"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-accent/30 blur-3xl"
        />
        <div className="relative space-y-2">
          <span className="font-mono text-[0.75rem] uppercase tracking-widest text-accent">
            {featured.eyebrow}
          </span>
          <h3 className="font-display text-lg leading-tight tracking-tight">
            {featured.title} <span className="text-accent">{featured.titleAccent}</span>
          </h3>
          <span className="inline-flex items-center gap-1 text-sm font-semibold text-accent">
            {featured.ctaLabel}
            <ArrowUpRight size={14} aria-hidden="true" />
          </span>
        </div>
      </Link>

      {/* Each group is a collapsible row — closed by default so the drawer
          scans short. Tap the header to expand the family's links. */}
      <BaseAccordion.Root className="mx-2 mt-1">
        {groups.map((group) => {
          return (
            <BaseAccordion.Item
              key={group.label}
              value={group.label}
              className="border-b border-border/60 last:border-b-0"
            >
              <BaseAccordion.Header>
                <BaseAccordion.Trigger
                  className="group flex w-full min-h-[3rem] items-center justify-between gap-3 rounded-xl px-2 py-3 text-left font-display text-base font-medium tracking-tight transition-colors hover:bg-accent-soft/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [&[data-panel-open]_.chev]:rotate-180"
                >
                  <span className="flex items-center gap-3">
                    <span className="grid h-8 w-8 place-items-center rounded-lg bg-accent-soft text-accent-soft-foreground">
                      <GroupIcon name={group.icon} size={14} />
                    </span>
                    {group.label}
                  </span>
                  <ChevronDown
                    size={18}
                    className="chev shrink-0 text-muted-foreground transition-transform duration-200"
                    aria-hidden="true"
                  />
                </BaseAccordion.Trigger>
              </BaseAccordion.Header>
              <BaseAccordion.Panel className="overflow-hidden data-[ending-style]:animate-accordion-up data-[starting-style]:animate-accordion-down">
                <ul className="space-y-0.5 pb-2 pl-11">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        onClick={onLinkClick}
                        className="flex min-h-[2.75rem] flex-col justify-center rounded-lg px-3 py-2 transition-colors hover:bg-accent-soft/40 active:bg-accent-soft/60"
                      >
                        <span className="text-base font-medium text-foreground">{link.label}</span>
                        {link.meta ? (
                          <span className="font-mono text-[0.7rem] uppercase tracking-widest text-muted-foreground">
                            {link.meta}
                          </span>
                        ) : null}
                      </Link>
                    </li>
                  ))}
                </ul>
              </BaseAccordion.Panel>
            </BaseAccordion.Item>
          );
        })}
      </BaseAccordion.Root>

      {isHiddenPage(routes.courses) ? null : (
        <Link
          href={routes.courses}
          onClick={onLinkClick}
          className="mt-3 mx-2 flex min-h-[3rem] items-center justify-between gap-3 rounded-2xl border border-border bg-card px-4 py-3.5 text-sm font-medium hover:border-accent/40"
        >
          <span>All courses</span>
          <ArrowUpRight size={14} className="text-accent" aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Shared group section — same data, different paddings per variant    */
/* ------------------------------------------------------------------ */

function GroupSection({
  group,
  onLinkClick,
  variant,
}: {
  group: CourseMenuGroup;
  onLinkClick?: () => void;
  variant: 'desktop' | 'mobile';
}) {
  return (
    <section className={variant === 'mobile' ? 'border-t border-border/60 pt-4 first:border-0 first:pt-0' : ''}>
      <header className={cn('flex items-center gap-2', variant === 'mobile' ? 'px-2 mb-2' : 'mb-3')}>
        <span className="grid h-7 w-7 place-items-center rounded-lg bg-accent-soft text-accent-soft-foreground">
          <GroupIcon name={group.icon} size={14} />
        </span>
        {group.hubHref ? (
          <Link
            href={group.hubHref}
            onClick={onLinkClick}
            className="font-mono text-[0.75rem] font-semibold uppercase tracking-widest text-foreground hover:text-accent"
          >
            {group.label}
          </Link>
        ) : (
          <span className="font-mono text-[0.75rem] font-semibold uppercase tracking-widest text-foreground">
            {group.label}
          </span>
        )}
      </header>

      <ul className={variant === 'mobile' ? 'space-y-0.5' : 'space-y-1'}>
        {group.links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              onClick={onLinkClick}
              className={cn(
                'group flex flex-col gap-0.5 rounded-lg transition-colors',
                variant === 'mobile'
                  ? 'px-3 py-3 hover:bg-accent-soft/40 active:bg-accent-soft/60'
                  : 'px-2 py-1.5 -mx-2 hover:bg-accent-soft/40',
              )}
            >
              <span
                className={cn(
                  'font-medium text-foreground transition-colors group-hover:text-accent',
                  variant === 'mobile' ? 'text-base' : 'text-sm',
                )}
              >
                {link.label}
              </span>
              {link.meta ? (
                <span className="font-mono text-[0.75rem] uppercase tracking-widest text-muted-foreground">
                  {link.meta}
                </span>
              ) : null}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Featured card (desktop only)                                        */
/* ------------------------------------------------------------------ */

function FeaturedCard({ featured, onLinkClick }: { featured: CourseMenuFeatured; onLinkClick?: () => void }) {
  return (
    <Link
      href={featured.href}
      onClick={onLinkClick}
      className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-accent/30 bg-gradient-to-br from-accent-soft/60 to-bg-deep p-6 text-foreground"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-accent/30 blur-3xl"
      />
      <div className="relative space-y-3">
        <span className="font-mono text-[0.75rem] uppercase tracking-widest text-accent">
          {featured.eyebrow}
        </span>
        <h3 className="font-display text-xl leading-tight tracking-tight">
          {featured.title} <span className="text-accent">{featured.titleAccent}</span>
        </h3>
        {featured.description ? <p className="text-sm text-ink-soft">{featured.description}</p> : null}
      </div>
      <span className="relative mt-4 inline-flex items-center gap-1 text-sm font-semibold text-accent">
        {featured.ctaLabel}
        <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
      </span>
    </Link>
  );
}

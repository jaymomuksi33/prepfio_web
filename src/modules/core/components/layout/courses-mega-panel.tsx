'use client';

import Link from 'next/link';
import { ArrowUpRight, BookOpenText, ChevronDown, Stethoscope, Activity, Award } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { Accordion as BaseAccordion } from '@base-ui/react/accordion';
import { cn } from '@/modules/core/lib/cn';

interface CourseLink {
  readonly label: string;
  readonly href: string;
  readonly meta?: string;
}

interface CourseGroup {
  readonly label: string;
  readonly icon: LucideIcon;
  readonly hubHref?: string;
  readonly links: readonly CourseLink[];
}

const COURSE_GROUPS: readonly CourseGroup[] = [
  {
    label: 'Pre-Nursing',
    icon: BookOpenText,
    hubHref: '/pre-nursing',
    links: [
      { label: 'TEAS 7', href: '/pre-nursing/teas-7', meta: 'Avg +12 pt lift' },
      { label: 'HESI A2', href: '/pre-nursing/hesi-a2', meta: 'All 8 subjects' },
      { label: 'Pre-Nursing hub', href: '/pre-nursing' },
    ],
  },
  {
    label: 'NCLEX',
    icon: Activity,
    hubHref: '/nclex',
    links: [
      { label: 'NCLEX-RN', href: '/nclex-rn', meta: '99% Sure PASS rate' },
      { label: 'NCLEX-PN', href: '/nclex-pn', meta: 'For LPN / LVN' },
      { label: 'NCLEX hub', href: '/nclex' },
    ],
  },
  {
    label: 'Nurse Practitioner',
    icon: Stethoscope,
    hubHref: '/nurse-practitioner',
    links: [
      { label: 'FNP', href: '/nurse-practitioner/fnp', meta: 'AANP + ANCC' },
      { label: 'AGNP', href: '/nurse-practitioner/agnp', meta: 'Adult-Gerontology' },
      { label: 'PMHNP', href: '/nurse-practitioner/pmhnp', meta: 'Psychiatric · ANCC' },
      { label: 'NP hub', href: '/nurse-practitioner' },
    ],
  },
  {
    label: 'CCRN',
    icon: Award,
    links: [
      { label: 'CCRN + 13.75 CE Credits', href: '/ccrn', meta: 'For ICU nurses' },
    ],
  },
];

interface CoursesMegaPanelProps {
  /** Called after any link inside is activated — used by the mobile drawer to close itself. */
  onLinkClick?: () => void;
  variant?: 'desktop' | 'mobile';
}

export function CoursesMegaPanel({ onLinkClick, variant = 'desktop' }: CoursesMegaPanelProps) {
  if (variant === 'mobile') {
    return <MobilePanel onLinkClick={onLinkClick} />;
  }
  return <DesktopPanel onLinkClick={onLinkClick} />;
}

/* ------------------------------------------------------------------ */
/* Desktop                                                             */
/* ------------------------------------------------------------------ */

function DesktopPanel({ onLinkClick }: { onLinkClick?: () => void }) {
  return (
    <div className="grid w-[min(980px,92vw)] gap-6 p-6 md:grid-cols-[minmax(220px,260px)_minmax(0,1fr)]">
      <FeaturedCard onLinkClick={onLinkClick} />

      <div className="grid gap-x-6 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
        {COURSE_GROUPS.map((group) => (
          <GroupSection
            key={group.label}
            group={group}
            onLinkClick={onLinkClick}
            variant="desktop"
          />
        ))}

        <Link
          href="/courses"
          onClick={onLinkClick}
          className="group col-span-full flex items-center justify-between gap-3 rounded-2xl border border-border bg-card px-4 py-3 text-sm font-medium transition-colors hover:border-accent/40"
        >
          <span>See every Testavia program in one place</span>
          <span className="inline-flex shrink-0 items-center gap-1 text-accent">
            All courses
            <ArrowUpRight
              size={14}
              className="transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </span>
        </Link>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Mobile                                                              */
/* ------------------------------------------------------------------ */

function MobilePanel({ onLinkClick }: { onLinkClick?: () => void }) {
  return (
    <div className="flex flex-col gap-1 px-2 pb-2">
      {/* Flagship featured card — stays visible above the accordion. */}
      <Link
        href="/nclex-rn"
        onClick={onLinkClick}
        className="group relative my-2 mx-2 overflow-hidden rounded-2xl border border-accent/30 bg-gradient-to-br from-accent-soft/60 to-bg-deep p-5"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-accent/30 blur-3xl"
        />
        <div className="relative space-y-2">
          <span className="font-mono text-[0.75rem] uppercase tracking-widest text-accent">
            Flagship · 99% pass rate
          </span>
          <h3 className="font-display text-lg leading-tight tracking-tight">
            NCLEX-RN — <span className="text-accent">Triple Pass Guarantee</span>
          </h3>
          <span className="inline-flex items-center gap-1 text-sm font-semibold text-accent">
            Open NCLEX-RN
            <ArrowUpRight size={14} aria-hidden="true" />
          </span>
        </div>
      </Link>

      {/* Each group is a collapsible row — closed by default so the drawer
          scans short. Tap the header to expand the family's links. */}
      <BaseAccordion.Root className="mx-2 mt-1">
        {COURSE_GROUPS.map((group) => {
          const Icon = group.icon;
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
                      <Icon size={14} aria-hidden="true" />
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

      <Link
        href="/courses"
        onClick={onLinkClick}
        className="mt-3 mx-2 flex min-h-[3rem] items-center justify-between gap-3 rounded-2xl border border-border bg-card px-4 py-3.5 text-sm font-medium hover:border-accent/40"
      >
        <span>All courses</span>
        <ArrowUpRight size={14} className="text-accent" aria-hidden="true" />
      </Link>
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
  group: CourseGroup;
  onLinkClick?: () => void;
  variant: 'desktop' | 'mobile';
}) {
  const Icon = group.icon;
  return (
    <section className={variant === 'mobile' ? 'border-t border-border/60 pt-4 first:border-0 first:pt-0' : ''}>
      <header className={cn('flex items-center gap-2', variant === 'mobile' ? 'px-2 mb-2' : 'mb-3')}>
        <span className="grid h-7 w-7 place-items-center rounded-lg bg-accent-soft text-accent-soft-foreground">
          <Icon size={14} aria-hidden="true" />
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
                <span
                  className={cn(
                    'font-mono uppercase tracking-widest text-muted-foreground',
                    variant === 'mobile' ? 'text-[0.75rem]' : 'text-[0.75rem]',
                  )}
                >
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

function FeaturedCard({ onLinkClick }: { onLinkClick?: () => void }) {
  return (
    <Link
      href="/nclex-rn"
      onClick={onLinkClick}
      className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-accent/30 bg-gradient-to-br from-accent-soft/60 to-bg-deep p-6 text-foreground"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-accent/30 blur-3xl"
      />
      <div className="relative space-y-3">
        <span className="font-mono text-[0.75rem] uppercase tracking-widest text-accent">
          Flagship · 99% pass rate
        </span>
        <h3 className="font-display text-xl leading-tight tracking-tight">
          NCLEX-RN with the <span className="text-accent">Triple Pass Guarantee</span>
        </h3>
        <p className="text-sm text-ink-soft">
          Pass first try or we refund, extend, AND coach. 47,200+ nurses passed with Testavia.
        </p>
      </div>
      <span className="relative mt-4 inline-flex items-center gap-1 text-sm font-semibold text-accent">
        Open NCLEX-RN
        <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
      </span>
    </Link>
  );
}

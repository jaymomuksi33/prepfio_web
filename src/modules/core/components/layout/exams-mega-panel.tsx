import Link from 'next/link';
import {
  ArrowUpRight,
  GraduationCap,
  ClipboardCheck,
  HeartPulse,
  Stethoscope,
  Zap,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { cn } from '@/modules/core/lib/cn';

interface ExamLink {
  readonly label: string;
  readonly href: string;
  readonly meta?: string;
}

interface ExamGroup {
  readonly label: string;
  readonly icon: LucideIcon;
  readonly hubHref?: string;
  readonly links: readonly ExamLink[];
}

const EXAM_GROUPS: readonly ExamGroup[] = [
  {
    label: 'NCLEX',
    icon: HeartPulse,
    hubHref: '/exams/nclex',
    links: [
      { label: 'NCLEX-RN', href: '/exams/nclex/rn', meta: 'For ADN / BSN grads' },
      { label: 'NCLEX-PN', href: '/exams/nclex/pn', meta: 'For LPN / LVN' },
      { label: 'NCLEX hub', href: '/exams/nclex' },
    ],
  },
  {
    label: 'Pre-Nursing',
    icon: GraduationCap,
    links: [
      { label: 'TEAS 7', href: '/exams/teas', meta: 'ATI · 170 Q' },
    ],
  },
  {
    label: 'HESI',
    icon: ClipboardCheck,
    hubHref: '/exams/hesi',
    links: [
      { label: 'HESI A2', href: '/exams/hesi/a2', meta: 'Admission · 8 subjects' },
      { label: 'HESI Exit (E²)', href: '/exams/hesi/exit', meta: 'NCLEX predictor' },
    ],
  },
  {
    label: 'NP Boards',
    icon: Stethoscope,
    links: [
      { label: 'FNP — AANP (FNP-C)', href: '/exams/fnp/aanp', meta: '100% clinical' },
      { label: 'FNP — ANCC (FNP-BC)', href: '/exams/fnp/ancc', meta: 'Clinical + non-clinical' },
      { label: 'AGNP', href: '/exams/agnp', meta: 'Adult-Gerontology' },
      { label: 'PMHNP', href: '/exams/pmhnp', meta: 'Mental health · ANCC' },
      { label: 'FNP hub', href: '/exams/fnp' },
    ],
  },
  {
    label: 'Critical Care',
    icon: Zap,
    links: [
      { label: 'CCRN (Adult)', href: '/exams/ccrn', meta: 'AACN · 150 Q' },
    ],
  },
];

interface ExamsMegaPanelProps {
  /** Called after any link inside is activated — used by the mobile drawer to close itself. */
  onLinkClick?: () => void;
  variant?: 'desktop' | 'mobile';
}

export function ExamsMegaPanel({ onLinkClick, variant = 'desktop' }: ExamsMegaPanelProps) {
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
        {EXAM_GROUPS.map((group) => (
          <GroupSection
            key={group.label}
            group={group}
            onLinkClick={onLinkClick}
            variant="desktop"
          />
        ))}

        <Link
          href="/exams"
          onClick={onLinkClick}
          className="group col-span-full flex items-center justify-between gap-3 rounded-2xl border border-border bg-card px-4 py-3 text-sm font-medium transition-colors hover:border-accent/40"
        >
          <span>Every exam, explained in one place</span>
          <span className="inline-flex shrink-0 items-center gap-1 text-accent">
            All exams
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
      <Link
        href="/exams/nclex"
        onClick={onLinkClick}
        className="group relative my-2 mx-2 overflow-hidden rounded-2xl border border-accent/30 bg-gradient-to-br from-accent-soft/60 to-bg-deep p-5"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-accent/30 blur-3xl"
        />
        <div className="relative space-y-2">
          <span className="font-mono text-[0.6rem] uppercase tracking-widest text-accent">
            Most-visited
          </span>
          <h3 className="font-display text-lg leading-tight tracking-tight">
            The NCLEX — <span className="text-accent">RN and PN explained</span>
          </h3>
          <span className="inline-flex items-center gap-1 text-sm font-semibold text-accent">
            Open NCLEX
            <ArrowUpRight size={14} aria-hidden="true" />
          </span>
        </div>
      </Link>

      {EXAM_GROUPS.map((group) => (
        <GroupSection
          key={group.label}
          group={group}
          onLinkClick={onLinkClick}
          variant="mobile"
        />
      ))}

      <Link
        href="/exams"
        onClick={onLinkClick}
        className="mt-2 mx-2 flex items-center justify-between gap-3 rounded-2xl border border-border bg-card px-4 py-3.5 text-sm font-medium hover:border-accent/40"
      >
        <span>All exams</span>
        <ArrowUpRight size={14} className="text-accent" aria-hidden="true" />
      </Link>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Shared group section                                                */
/* ------------------------------------------------------------------ */

function GroupSection({
  group,
  onLinkClick,
  variant,
}: {
  group: ExamGroup;
  onLinkClick?: () => void;
  variant: 'desktop' | 'mobile';
}) {
  const Icon = group.icon;
  return (
    <section
      className={variant === 'mobile' ? 'border-t border-border/60 pt-4 first:border-0 first:pt-0' : ''}
    >
      <header
        className={cn('flex items-center gap-2', variant === 'mobile' ? 'px-2 mb-2' : 'mb-3')}
      >
        <span className="grid h-7 w-7 place-items-center rounded-lg bg-accent-soft text-accent-soft-foreground">
          <Icon size={14} aria-hidden="true" />
        </span>
        {group.hubHref ? (
          <Link
            href={group.hubHref}
            onClick={onLinkClick}
            className="font-mono text-[0.65rem] font-semibold uppercase tracking-widest text-foreground hover:text-accent"
          >
            {group.label}
          </Link>
        ) : (
          <span className="font-mono text-[0.65rem] font-semibold uppercase tracking-widest text-foreground">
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
                    variant === 'mobile' ? 'text-[0.62rem]' : 'text-[0.6rem]',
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
      href="/exams/nclex"
      onClick={onLinkClick}
      className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-accent/30 bg-gradient-to-br from-accent-soft/60 to-bg-deep p-6 text-foreground"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-accent/30 blur-3xl"
      />
      <div className="relative space-y-3">
        <span className="font-mono text-[0.6rem] uppercase tracking-widest text-accent">
          Most-visited
        </span>
        <h3 className="font-display text-xl leading-tight tracking-tight">
          The NCLEX — <span className="text-accent">RN vs PN, explained.</span>
        </h3>
        <p className="text-sm text-ink-soft">
          Two versions, same license. Pick the right one and start free.
        </p>
      </div>
      <span className="relative mt-4 inline-flex items-center gap-1 text-sm font-semibold text-accent">
        Open NCLEX hub
        <ArrowUpRight
          size={14}
          className="transition-transform group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      </span>
    </Link>
  );
}

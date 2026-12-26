import { isHiddenPage } from '@/modules/core/lib/hidden-pages';
import Link from 'next/link';
import { ArrowUpRight, Activity } from 'lucide-react';
import { cn } from '@/modules/core/lib/cn';
import { routes } from '@/modules/core/lib/routes';
import { getServiceAvailability } from '@/modules/catalog/lib/service-availability';

/**
 * `SidebarExamsCard` — exam/course discovery card in the post sidebar.
 *
 * Editorial sidebar real estate doubles as the funnel entry point on a
 * blog post. This card surfaces the full taxonomy of PrepFio's exam
 * tracks grouped by family (NCLEX, Pre-nursing, NP, Critical care) and
 * highlights the track most relevant to the current post.
 *
 * The "active" track is the one whose `matchCategorySlug` equals the
 * post's `categorySlug` — when a reader is on an NCLEX-PN post, the
 * NCLEX-PN row gets a blue rail + filled chevron; the others stay
 * muted. Pure server-render; no client JS required.
 *
 * Track URLs are real money pages — verified against the marketing
 * route segments under `src/app/(marketing)/`.
 */

interface ExamGroup {
  readonly family: string;
  readonly tracks: readonly {
    readonly name: string;
    readonly tagline: string;
    readonly href: string;
    readonly matchCategorySlug?: string;
  }[];
}

const EXAM_GROUPS: readonly ExamGroup[] = [
  {
    family: 'NCLEX',
    tracks: [
      {
        name: 'NCLEX-RN',
        tagline: 'Registered nurse licensure',
        href: '/nclex-rn',
        matchCategorySlug: 'nclex-rn',
      },
      {
        name: 'NCLEX-PN',
        tagline: 'Practical nurse licensure',
        href: '/nclex-pn',
        matchCategorySlug: 'nclex-pn',
      },
    ],
  },
  {
    family: 'Pre-nursing',
    tracks: [
      {
        name: 'TEAS 7',
        tagline: 'Nursing school entry',
        href: '/pre-nursing/teas-7',
        matchCategorySlug: 'pre-nursing',
      },
      {
        name: 'HESI A2',
        tagline: 'Nursing school entry',
        href: '/pre-nursing/hesi-a2',
        matchCategorySlug: 'pre-nursing',
      },
    ],
  },
  {
    family: 'Nurse practitioner',
    tracks: [
      {
        name: 'FNP',
        tagline: 'Family across the lifespan',
        href: '/nurse-practitioner/fnp',
        matchCategorySlug: 'nurse-practitioner',
      },
      {
        name: 'AGNP',
        tagline: 'Adult & gerontology',
        href: '/nurse-practitioner/agnp',
        matchCategorySlug: 'nurse-practitioner',
      },
      {
        name: 'PMHNP',
        tagline: 'Psychiatric & mental health',
        href: '/nurse-practitioner/pmhnp',
        matchCategorySlug: 'nurse-practitioner',
      },
    ],
  },
  {
    family: 'Critical care',
    tracks: [
      {
        name: 'CCRN',
        tagline: 'Adult, ped, or neonatal ICU',
        href: '/ccrn',
        matchCategorySlug: 'critical-care',
      },
    ],
  },
];

export async function SidebarExamsCard({
  categorySlug,
}: {
  readonly categorySlug: string | null;
}) {
  // Hide tracks for services the app does not run, drop families left empty, and
  // keep the headline count honest — all driven by service-availability.ts.
  const availability = await getServiceAvailability();
  const liveGroups = EXAM_GROUPS.map((group) => ({
    ...group,
    tracks: group.tracks.filter((track) => !availability.isHiddenServicePath(track.href) && !isHiddenPage(track.href)),
  })).filter((group) => group.tracks.length > 0);
  const trackCount = liveGroups.reduce((total, group) => total + group.tracks.length, 0);

  return (
    <section
      aria-labelledby="sidebar-exams"
      className="relative overflow-hidden rounded-2xl border border-border bg-card"
    >
      {/* ECG-pulse line decoration across the top — subtle medical brand
          cue that differentiates this card from the other sidebar tiles. */}
      <svg
        viewBox="0 0 300 12"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-3 w-full"
      >
        <path
          d="M0 6 L60 6 L70 2 L78 10 L86 0 L94 12 L102 6 L180 6 L188 3 L196 9 L204 6 L300 6"
          stroke="var(--accent)"
          strokeWidth="1.5"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      <div className="space-y-5 p-5 pt-7">
        <header className="space-y-1">
          <p
            id="sidebar-exams"
            className="inline-flex items-center gap-2 font-mono text-[12px] uppercase tracking-[0.22em] text-accent"
          >
            <Activity size={11} aria-hidden="true" />
            Prep for your exam
          </p>
          <p className="font-display text-[15px] font-medium leading-snug tracking-tight">
            {trackCount} tracks. <span className="italic text-ink-soft">One method.</span>
          </p>
        </header>

        <ul className="space-y-5">
          {liveGroups.map((group) => (
            <li key={group.family} className="space-y-1.5">
              <p className="font-mono text-[12px] uppercase tracking-[0.22em] text-ink-soft">
                {group.family}
              </p>
              <ul className="-mx-2">
                {group.tracks.map((track) => {
                  const isActive =
                    categorySlug !== null &&
                    track.matchCategorySlug === categorySlug;
                  return (
                    <li key={track.href}>
                      <Link
                        href={track.href}
                        aria-current={isActive ? 'page' : undefined}
                        className={cn(
                          'group flex items-center justify-between gap-3 rounded-lg px-2 py-2 transition-colors',
                          isActive
                            ? 'bg-accent/10 text-foreground'
                            : 'text-ink-soft hover:bg-bg-tint hover:text-foreground',
                        )}
                      >
                        <span className="grid leading-tight">
                          <span
                            className={cn(
                              'font-display text-[14px] tracking-tight transition-colors',
                              isActive
                                ? 'font-medium text-accent'
                                : 'font-medium text-foreground group-hover:text-accent',
                            )}
                          >
                            {track.name}
                          </span>
                          <span className="text-[12px] text-ink-soft">
                            {track.tagline}
                          </span>
                        </span>
                        <ArrowUpRight
                          size={14}
                          aria-hidden="true"
                          className={cn(
                            'shrink-0 transition-transform',
                            isActive
                              ? 'text-accent'
                              : 'text-ink-soft group-hover:translate-x-0.5 group-hover:translate-y-[-2px] group-hover:text-accent',
                          )}
                        />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </li>
          ))}
        </ul>

        {isHiddenPage(routes.pricing) ? null : (
          <div className="border-t border-border pt-4">
            <Link
              href={routes.pricing}
              className="inline-flex items-center gap-1.5 font-mono text-[12px] uppercase tracking-[0.22em] text-accent underline-offset-4 hover:underline"
            >
              Compare all plans
              <ArrowUpRight size={11} aria-hidden="true" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}

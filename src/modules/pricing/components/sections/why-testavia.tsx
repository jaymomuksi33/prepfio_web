import {
  BookOpenCheck,
  CircleDollarSign,
  Lock,
  MonitorSmartphone,
  Quote,
  ShieldCheck,
  Trophy,
  Users,
  Video,
} from 'lucide-react';

/**
 * "Why Testavia" — outcome proof + the floor that every plan ships with.
 * Sits between the catalog hub and the FAQ. Two visual blocks:
 *   1. Three editorial tiles (big number, students passed, headshot quote).
 *   2. Six "every plan includes" chips for the universal feature floor.
 */
export function WhyTestavia() {
  return (
    <section className="section">
      <div className="container space-y-12">
        <header className="space-y-3 text-center">
          <span className="eyebrow">Why Testavia · The receipts</span>
          <h2 className="display-h2 mx-auto max-w-3xl">
            We measure ourselves by{' '}
            <span className="display-accent">first-try pass rates.</span>
          </h2>
          <p className="lead mx-auto text-center">
            Not enrollments. Not testimonials. The number that decides whether you start
            your career on schedule.
          </p>
        </header>

        <ul className="grid grid-cols-1 gap-4 md:gap-5 lg:grid-cols-3">
          <StatTile
            icon={<Trophy size={20} aria-hidden="true" />}
            number="94%"
            label="first-try pass rate"
            note="Blended across all exam families, 2024–2025 cohort. Per-exam rates are listed on each course page."
            tone="accent"
          />
          <StatTile
            icon={<Users size={20} aria-hidden="true" />}
            number="120k+"
            label="nurses who passed with us"
            note="Pre-Nursing, Nursing School, and NCLEX — counted at single-cert level."
            tone="muted"
          />
          <QuoteTile />
        </ul>

        <div className="rounded-3xl border border-border bg-card/60 p-6 shadow-sm md:p-8">
          <header className="mb-6 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
            <h3 className="font-display text-xl tracking-tight">
              Standard in every Testavia plan
            </h3>
            <p className="font-mono text-[0.7rem] uppercase tracking-widest text-muted-foreground">
              No upsells for the basics
            </p>
          </header>
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <FeatureChip
              icon={<BookOpenCheck size={16} aria-hidden="true" />}
              label="NGN-aligned content"
              detail="Every question written to the current NCSBN test plan."
            />
            <FeatureChip
              icon={<Video size={16} aria-hidden="true" />}
              label="Video rationale on every Q"
              detail="A short, on-camera explanation, not a wall of text."
            />
            <FeatureChip
              icon={<MonitorSmartphone size={16} aria-hidden="true" />}
              label="Mobile + web access"
              detail="One login. Pick up where you left off on any device."
            />
            <FeatureChip
              icon={<ShieldCheck size={16} aria-hidden="true" />}
              label="30-day money-back"
              detail="Use 14 days, decide it's not for you, get every dollar back."
            />
            <FeatureChip
              icon={<Lock size={16} aria-hidden="true" />}
              label="Secure Stripe checkout"
              detail="No card stored on our servers. Cancel anytime in two clicks."
            />
            <FeatureChip
              icon={<CircleDollarSign size={16} aria-hidden="true" />}
              label="Pay once, no auto-renew"
              detail="It's a flat purchase, not a subscription. Your card is charged once."
            />
          </ul>
        </div>
      </div>
    </section>
  );
}

interface StatTileProps {
  readonly icon: React.ReactNode;
  readonly number: string;
  readonly label: string;
  readonly note: string;
  readonly tone: 'accent' | 'muted';
}

function StatTile({ icon, number, label, note, tone }: StatTileProps) {
  return (
    <li className="relative isolate flex flex-col gap-4 overflow-hidden rounded-3xl border border-border bg-card p-7 shadow-sm">
      <span
        aria-hidden="true"
        className={
          tone === 'accent'
            ? 'pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-accent/15 blur-3xl'
            : 'pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-foreground/5 blur-3xl'
        }
      />
      <span
        className={
          tone === 'accent'
            ? 'grid h-10 w-10 place-items-center rounded-full bg-accent/15 text-accent'
            : 'grid h-10 w-10 place-items-center rounded-full bg-foreground/10 text-foreground'
        }
      >
        {icon}
      </span>
      <p className="font-display text-6xl leading-none tracking-tight tabular-nums">
        {number}
      </p>
      <p className="font-mono text-[0.7rem] uppercase tracking-widest text-muted-foreground">
        {label}
      </p>
      <p className="text-sm leading-snug text-ink-soft">{note}</p>
    </li>
  );
}

function QuoteTile() {
  return (
    <li className="relative isolate flex flex-col justify-between gap-5 overflow-hidden rounded-3xl border border-accent/40 bg-card p-7 shadow-glow">
      <Quote size={20} className="text-accent" aria-hidden="true" />
      <blockquote className="font-serif text-2xl italic leading-snug text-foreground">
        &ldquo;Passed NCLEX in 85 questions. The CAT simulator felt identical to test day —
        and I&apos;d paid less than what I&apos;d spent on one textbook.&rdquo;
      </blockquote>
      <figcaption className="space-y-1">
        <p className="font-display text-base tracking-tight">Ashley Martinez, RN</p>
        <p className="font-mono text-[0.7rem] uppercase tracking-widest text-accent">
          NCLEX-RN · first-try pass · April 2025
        </p>
      </figcaption>
    </li>
  );
}

interface FeatureChipProps {
  readonly icon: React.ReactNode;
  readonly label: string;
  readonly detail: string;
}

function FeatureChip({ icon, label, detail }: FeatureChipProps) {
  return (
    <li className="flex items-start gap-3 rounded-2xl border border-border/60 bg-bg-tint/40 p-4">
      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-accent/10 text-accent">
        {icon}
      </span>
      <div className="space-y-0.5">
        <p className="text-sm font-medium text-foreground">{label}</p>
        <p className="text-xs leading-snug text-ink-soft">{detail}</p>
      </div>
    </li>
  );
}

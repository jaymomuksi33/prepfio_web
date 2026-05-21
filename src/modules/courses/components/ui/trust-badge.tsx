import {
  Award,
  BadgeCheck,
  Lock,
  Newspaper,
  ShieldCheck,
  type LucideIcon,
} from 'lucide-react';
import { cn } from '@/modules/core/lib/cn';
import type { TrustBadgeId } from '@/modules/courses/types';

interface TrustBadgeMeta {
  readonly icon: LucideIcon;
  readonly label: string;
  readonly sublabel: string;
}

const TRUST_BADGE_META: Record<TrustBadgeId, TrustBadgeMeta> = {
  'secure-checkout': {
    icon: Lock,
    label: 'Secure checkout',
    sublabel: '256-bit SSL · Stripe',
  },
  'money-back': {
    icon: ShieldCheck,
    label: '30-day refund',
    sublabel: 'No questions asked',
  },
  accreditation: {
    icon: Award,
    label: 'ANCC accredited',
    sublabel: 'Accepted in all 50 states',
  },
  'as-seen-in': {
    icon: Newspaper,
    label: 'As seen in',
    sublabel: 'Modern Healthcare · NurseJournal',
  },
};

interface TrustBadgeProps {
  badge: TrustBadgeId;
  variant?: 'tile' | 'inline';
  className?: string;
}

export function TrustBadge({ badge, variant = 'tile', className }: TrustBadgeProps) {
  const meta = TRUST_BADGE_META[badge];
  const Icon = meta.icon;

  if (variant === 'inline') {
    return (
      <span className={cn('inline-flex items-center gap-1.5 text-xs text-ink-soft', className)}>
        <Icon size={14} className="text-accent" aria-hidden="true" />
        <span>{meta.label}</span>
      </span>
    );
  }

  return (
    <div
      className={cn(
        'flex items-center gap-3 rounded-2xl border border-border bg-card/60 px-3.5 py-2.5',
        className,
      )}
    >
      <span className="grid h-9 w-9 place-items-center rounded-full bg-accent-soft text-accent-soft-foreground">
        <Icon size={16} aria-hidden="true" />
      </span>
      <div className="flex flex-col">
        <span className="text-xs font-semibold leading-tight">{meta.label}</span>
        <span className="font-mono text-[0.75rem] uppercase tracking-wider text-muted-foreground">
          {meta.sublabel}
        </span>
      </div>
    </div>
  );
}

export function BadgeCheckIcon({ size = 14 }: { size?: number }) {
  return <BadgeCheck size={size} className="text-accent" aria-hidden="true" />;
}

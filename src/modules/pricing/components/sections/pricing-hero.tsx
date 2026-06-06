import { ShieldCheck, Users, Trophy } from 'lucide-react';

interface PricingHeroProps {
  readonly catalogCount: number;
}

export function PricingHero({ catalogCount }: PricingHeroProps) {
  return (
    <section className="section pb-0">
      <div className="container max-w-4xl text-center">
        <span className="eyebrow">Pricing · {catalogCount} courses</span>
        <h1 className="display-h1 mt-6">
          Affordable nursing exam prep{' '}
          <span className="display-accent">that actually passes you.</span>
        </h1>
        <p className="lead mx-auto mt-6 text-center">
          From the TEAS to the NCLEX.{' '}
          <span className="text-foreground">
            Most students pick the 90-day Bundle at $89
          </span>{' '}
          — pass first try or get your money back.
        </p>

        <ul className="mx-auto mt-10 grid max-w-3xl grid-cols-1 gap-4 sm:grid-cols-3">
          <TrustStat
            icon={<Trophy size={18} aria-hidden="true" />}
            value="94%"
            label="first-try pass rate*"
          />
          <TrustStat
            icon={<Users size={18} aria-hidden="true" />}
            value="120k+"
            label="students passed"
          />
          <TrustStat
            icon={<ShieldCheck size={18} aria-hidden="true" />}
            value="30 days"
            label="money-back, no questions"
          />
        </ul>
      </div>
    </section>
  );
}

interface TrustStatProps {
  readonly icon: React.ReactNode;
  readonly value: string;
  readonly label: string;
}

function TrustStat({ icon, value, label }: TrustStatProps) {
  return (
    <li className="flex items-center gap-3 rounded-2xl border border-border bg-card/60 px-5 py-3 text-left backdrop-blur-sm">
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-accent/10 text-accent">
        {icon}
      </span>
      <span className="flex flex-col leading-tight">
        <span className="font-display text-xl tracking-tight">{value}</span>
        <span className="font-mono text-[0.7rem] uppercase tracking-widest text-muted-foreground">
          {label}
        </span>
      </span>
    </li>
  );
}

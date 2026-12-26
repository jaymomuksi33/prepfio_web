import { TrendingUp } from 'lucide-react';
import type { CourseCareerRoi } from '@/modules/courses/types';

interface CourseCareerRoiProps {
  roi: CourseCareerRoi;
}

export function CourseCareerRoi({ roi }: CourseCareerRoiProps) {
  return (
    <section className="section section-tint">
      <div className="container max-w-5xl">
        <div className="grid gap-8 md:grid-cols-[1fr_1fr] md:items-center">
          <div className="space-y-4">
            <span className="eyebrow">Career ROI</span>
            <h2 className="display-h2">{roi.headline}</h2>
            <p className="lead">{roi.description}</p>
          </div>
          <div className="space-y-5 rounded-3xl border border-border bg-card p-7 shadow-sm">
            <div className="flex items-center gap-3 border-b border-border/60 pb-5">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-success/15 text-success-text">
                <TrendingUp size={22} aria-hidden="true" />
              </span>
              <div>
                <p className="font-mono text-[0.75rem] uppercase tracking-widest text-muted-foreground">
                  Avg. salary lift
                </p>
                <p className="font-display text-3xl leading-none tracking-tight text-success-text">
                  {roi.avgSalaryLift}
                </p>
              </div>
            </div>
            <ul className="space-y-2.5 text-sm">
              {roi.bullets.map((b) => (
                <li key={b} className="flex items-start gap-2.5">
                  <span aria-hidden className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-success" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

import Link from 'next/link';
import { Building2, Download } from 'lucide-react';
import { Button } from '@/modules/core/components/ui/button';
import type { CourseEmployerReimbursement } from '@/modules/courses/types';

interface CourseEmployerReimbursementProps {
  reimbursement: CourseEmployerReimbursement;
}

export function CourseEmployerReimbursement({
  reimbursement: r,
}: CourseEmployerReimbursementProps) {
  return (
    <section className="section">
      <div className="container">
        <div className="overflow-hidden rounded-3xl border border-border bg-card p-7 shadow-sm md:p-10">
          <div className="grid gap-8 md:grid-cols-[1fr_1fr] md:items-center">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-accent-soft text-accent-soft-foreground">
                  <Building2 size={20} aria-hidden="true" />
                </span>
                <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                  For employed nurses
                </span>
              </div>
              <h2 className="display-h2">{r.headline}</h2>
              <p className="lead">{r.description}</p>
              <Button asChild variant="ghost" size="md">
                <Link href={r.downloadHref}>
                  <Download size={16} aria-hidden="true" />
                  {r.downloadLabel}
                </Link>
              </Button>
            </div>

            <ul className="space-y-2.5 rounded-2xl border border-border bg-bg-deep p-5 text-sm">
              {r.bullets.map((b) => (
                <li
                  key={b}
                  className="flex items-start gap-2.5"
                >
                  <span aria-hidden className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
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

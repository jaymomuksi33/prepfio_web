import Link from 'next/link';
import { ArrowRight, Target } from 'lucide-react';
import { Button } from '@/modules/core/components/ui/button';
import { routes } from '@/modules/core/lib/routes';
import { fetchDiagnosticPreviews } from '../lib/api-client';

/**
 * Introduces the free diagnostic, only while the app offers a preview. With `programSlug` it speaks for that program
 * alone, so a course page never invites anyone to another exam's diagnostic.
 */
export async function DiagnosticPromo({ programSlug }: { readonly programSlug?: string | undefined }) {
  const previews = await fetchDiagnosticPreviews();
  const preview = programSlug ? previews.find((option) => option.program.slug === programSlug) : previews[0];
  if (!preview) {
    return null;
  }

  return (
    <section className="section">
      <div className="container">
        <div className="flex flex-col items-start gap-6 rounded-3xl border border-border bg-bg-tint p-6 sm:p-10 md:flex-row md:items-center">
          <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-primary/10 text-primary">
            <Target className="size-7" aria-hidden />
          </span>
          <div className="flex-1 space-y-2">
            <h2 className="font-display text-2xl tracking-tight text-foreground sm:text-3xl">
              Find your weak spots before you study
            </h2>
            <p className="max-w-2xl text-ink-soft">
              {`The free ${preview.program.name} diagnostic shows which subjects and topics you are strong in and which to work on first, so you do not study everything to fix a few things.`}
            </p>
          </div>
          <Button asChild size="lg">
            <Link href={routes.freeDiagnostic}>
              {`Try ${preview.questions.length} questions`}
              <ArrowRight className="size-4" aria-hidden />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

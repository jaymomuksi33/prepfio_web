import Link from 'next/link';
import { ArrowRight, FileText, Check } from 'lucide-react';
import type { ClinicalCaseBannerBlock } from '../../types';
import { Button } from '@/modules/core/components/ui/button';
import { BannerShell, bannerEyebrowClass } from './banner-shell';

/**
 * `ClinicalCaseBanner` — NGN-style worked case study with answer reveal.
 *
 * Visual identity: styled like a medical chart page — header bar with a
 * "CASE #" label, a 4-option grid with one option marked correct (blue
 * tick + tinted background), and a "Rationale" sidebar treatment after
 * the reveal. Mono labels, generous spacing, white-on-tint chart aesthetic.
 *
 * Static reveal (no interactivity) — the answer is shown by default so
 * readers see exactly what the question + reveal look like. The CTA
 * promises more practice on the money page.
 */
export function ClinicalCaseBanner({ block }: { block: ClinicalCaseBannerBlock }) {
  return (
    <BannerShell tone="surface" className="!p-0" aria-label={block.caseTitle}>
      {/* Chart header */}
      <div className="flex flex-wrap items-center gap-3 border-b border-border bg-bg-tint px-5 py-4 sm:px-7 md:px-9">
        <FileText size={16} aria-hidden="true" className="text-accent" />
        <p className={bannerEyebrowClass}>{block.eyebrow ?? 'NGN sample case'}</p>
        <span aria-hidden="true" className="h-3 w-px bg-border" />
        <p className="font-mono text-[12px] uppercase tracking-widest text-foreground">
          {block.caseTitle}
        </p>
      </div>

      <div className="grid gap-6 p-5 sm:p-7 md:p-9 lg:grid-cols-[1.4fr_1fr] lg:gap-10">
        <div className="space-y-5">
          <p className="text-[15px] leading-[1.7] text-foreground/85">
            {block.stem}
          </p>

          <ol className="space-y-2">
            {block.options.map((opt, i) => {
              const correct = i === block.correctIndex;
              const letter = String.fromCharCode(65 + i);
              return (
                <li
                  key={i}
                  className={
                    correct
                      ? 'grid grid-cols-[auto_auto_1fr] items-start gap-3 rounded-xl border border-accent/40 bg-accent/10 px-4 py-3'
                      : 'grid grid-cols-[auto_auto_1fr] items-start gap-3 rounded-xl border border-border bg-bg-tint px-4 py-3'
                  }
                >
                  <span
                    className={
                      correct
                        ? 'mt-0.5 grid h-5 w-5 place-items-center rounded-full bg-accent text-accent-foreground'
                        : 'mt-0.5 grid h-5 w-5 place-items-center rounded-full border border-border text-ink-soft'
                    }
                  >
                    {correct ? (
                      <Check size={12} aria-hidden="true" strokeWidth={3} />
                    ) : null}
                  </span>
                  <span
                    className={
                      correct
                        ? 'font-mono text-xs font-semibold uppercase tracking-widest text-accent'
                        : 'font-mono text-xs uppercase tracking-widest text-ink-soft'
                    }
                  >
                    {letter}
                  </span>
                  <span
                    className={
                      correct
                        ? 'text-[14px] leading-relaxed text-foreground'
                        : 'text-[14px] leading-relaxed text-ink-soft'
                    }
                  >
                    {opt}
                  </span>
                </li>
              );
            })}
          </ol>
        </div>

        {/* Rationale sidebar */}
        <div className="space-y-4 rounded-2xl border border-border bg-bg-tint p-5">
          <p className="font-mono text-[12px] uppercase tracking-[0.22em] text-accent">
            Rationale
          </p>
          <p className="text-[13px] leading-relaxed text-foreground/85">
            {block.rationale}
          </p>
          <hr className="rule" />
          <Button asChild variant="ghost" size="md" className="w-full">
            <Link href={block.cta.href}>
              {block.cta.label}
              <ArrowRight size={12} aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </div>
    </BannerShell>
  );
}

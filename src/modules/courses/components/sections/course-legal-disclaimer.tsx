interface CourseLegalDisclaimerProps {
  /** Fine-print disclaimer text from the course entry. */
  text: string;
}

/**
 * Fine-print legal footnote rendered just above the page footer.
 *
 * Carries the claims qualifiers (which outcome stats are footnoted, the
 * data range behind them, "results may vary") and trademark attribution
 * (NCLEX-RN® / NGN® belong to NCSBN). Deliberately low-contrast and small —
 * it's a compliance footnote, not a sales element — but always present so
 * the asterisked claims above it have a visible referent.
 *
 * Server component: pure content.
 */
export function CourseLegalDisclaimer({ text }: CourseLegalDisclaimerProps) {
  return (
    <aside aria-label="Legal disclaimer" className="border-t border-border bg-bg-deep">
      <div className="container max-w-4xl py-8">
        <p className="text-xs leading-relaxed text-muted-foreground">{text}</p>
      </div>
    </aside>
  );
}

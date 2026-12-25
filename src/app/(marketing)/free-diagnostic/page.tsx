import type { Metadata } from 'next';
import { Button } from '@/modules/core/components/ui/button';
import { appUrls } from '@/modules/core/lib/routes';
import { PreviewQuiz } from '@/modules/diagnostic/components/preview-quiz';
import { fetchDiagnosticPreviews } from '@/modules/diagnostic/lib/api-client';
import { buildMetadata } from '@/modules/seo/lib/metadata';

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata({
    title: 'Free diagnostic test',
    description:
      'Try the first questions of the PrepFio diagnostic, then finish it free to see your strengths and weak spots by subject and topic.',
    path: '/free-diagnostic',
  });
}

/** The diagnostic's first questions, asked here and finished in the app. */
export default async function FreeDiagnosticPage() {
  const previews = await fetchDiagnosticPreviews();

  return (
    <section className="section">
      <div className="container space-y-8">
        <header className="mx-auto max-w-2xl space-y-3 text-center">
          <span className="eyebrow">Free diagnostic</span>
          <h1 className="font-display text-4xl tracking-tight text-foreground sm:text-5xl">
            Know where you stand before you study
          </h1>
          <p className="text-ink-soft">
            Answer a few questions now. Finish the diagnostic with a free account and see your strengths and weak spots by
            subject and topic, with what to study first.
          </p>
        </header>

        {previews.length > 0 ? (
          <PreviewQuiz previews={previews} />
        ) : (
          <div className="mx-auto max-w-2xl space-y-4 rounded-2xl border border-border bg-card p-8 text-center">
            <p className="text-ink-soft">The preview questions are not available right now.</p>
            <Button asChild size="lg">
              <a href={appUrls.register}>Create a free account</a>
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}

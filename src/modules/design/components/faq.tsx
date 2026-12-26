import { FaqJsonLd } from '@/modules/seo/components/json-ld';

export interface Question {
  readonly question: string;
  readonly answer: string;
}

/** The questions of a page as disclosures, described to search engines as well. */
export function FaqList({ questions, className }: { questions: readonly Question[]; className: string }) {
  return (
    <div className={className}>
      <FaqJsonLd questions={questions} />
      {questions.map((item) => (
        <details key={item.question}>
          <summary>{item.question}</summary>
          <p>{item.answer}</p>
        </details>
      ))}
    </div>
  );
}

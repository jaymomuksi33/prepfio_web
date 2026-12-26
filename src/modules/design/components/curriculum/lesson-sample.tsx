import Image from 'next/image';
import type { CurriculumSample } from '@/modules/curriculum/types';

/** The blocks of the extract: the app sanitizes their HTML before it sends it. */
function Blocks({ blocks }: { blocks: CurriculumSample['blocks'] }) {
  return blocks.map((block, index) =>
    block.type === 'heading' ? (
      <h4 key={index} dangerouslySetInnerHTML={{ __html: block.html }} />
    ) : (
      <div key={index} dangerouslySetInnerHTML={{ __html: block.html }} />
    ),
  );
}

export function LessonSample({ sample, subject }: { sample: CurriculumSample; subject: string }) {
  // The design shows the opening two paragraphs and folds the rest away.
  const paragraphs = sample.blocks.flatMap((block, index) => (block.type === 'paragraph' ? [index] : []));
  const cut = (paragraphs[1] ?? sample.blocks.length - 1) + 1;
  const rest = sample.blocks.slice(cut);

  return (
    <section className="section sample-section" id="sample-lesson">
      <div className="shell">
        <div className="sample-intro">
          <div>
            <h2>See how we teach</h2>
            <p>Explore an actual extract from the PrepFio {subject} study guide.</p>
          </div>
          <span className="free-label">Free lesson preview</span>
        </div>
        <article className="sample-card">
          <div className="sample-copy">
            <p className="kicker">{sample.unit}</p>
            <h3>{sample.title}</h3>
            <Blocks blocks={sample.blocks.slice(0, cut)} />
            {rest.length > 0 ? (
              <details className="sample-more">
                <summary>Read more from this lesson</summary>
                <Blocks blocks={rest} />
              </details>
            ) : null}
          </div>
          {sample.image || sample.takeaway ? (
            <figure>
              {sample.image ? (
                <>
                  {/* Served by the app at its own size, so it is not re-encoded here. */}
                  <Image src={sample.image.url} alt={sample.image.caption ?? `${sample.title} illustration`} width={800} height={500} unoptimized />
                  {sample.image.caption ? <figcaption>{sample.image.caption}</figcaption> : null}
                </>
              ) : null}
              {sample.takeaway ? (
                <div className="takeaway">
                  <strong>Key takeaway</strong>
                  <p>{sample.takeaway}</p>
                </div>
              ) : null}
            </figure>
          ) : null}
        </article>
      </div>
    </section>
  );
}

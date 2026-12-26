import Link from 'next/link';
import type { LiveProgram } from '@/modules/catalog/types';
import { appUrls } from '@/modules/core/lib/routes';
import type { ExamPage } from '../../lib/exams';
import '../../styles/exam.css';
import '../../styles/extras.css';
import '../../styles/fonts.css';

interface SubjectPageProps {
  readonly page: ExamPage;
  readonly subject: LiveProgram['subjects'][number];
  /** Whether this subject has a free practice set. */
  readonly practice: boolean;
  readonly sold: boolean;
}

/** One subject of an exam the design gives no full curriculum pages: its topics, as the app has them. */
export function SubjectPageView({ page, subject, practice, sold }: SubjectPageProps) {
  const copy = page.subjects.find((entry) => entry.match.test(subject.name));

  return (
    <div className="pfd-exam">
      <section className="subhero">
        <div className="wrap">
          <nav className="crumb" aria-label="Breadcrumb">
            <Link href={page.path}>{page.name}</Link> / Curriculum
          </nav>
          <h1>{subject.name}</h1>
          {copy ? <p>{copy.description}</p> : null}
          <div className="actions">
            {practice ? <Link className="btn" href={`${page.path}/practice?subject=${subject.slug}`}>Try free practice</Link> : null}
            {sold ? (
              <Link className="btn secondary" href={`${page.path}#pricing`}>Explore plans</Link>
            ) : (
              <a className="btn secondary" href={appUrls.register}>Get started</a>
            )}
          </div>
        </div>
      </section>
      <section className="section wrap">
        <h2>Curriculum overview</h2>
        <p style={{ margin: '14px 0 24px' }}>Explore the core areas.</p>
        <div id="sub-topics">
          {subject.topics.map((topic) => (
            <article className="subtopic" key={topic.slug}>
              <h3>{topic.name}</h3>
              <p>Explore this topic with guided lessons and targeted practice in the academy.</p>
            </article>
          ))}
        </div>
        <Link className="btn secondary" href={`${page.path}#curriculum`} style={{ marginTop: 30 }}>Back to all subjects</Link>
      </section>
    </div>
  );
}

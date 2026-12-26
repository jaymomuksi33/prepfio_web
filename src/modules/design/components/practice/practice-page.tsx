import Link from 'next/link';
import { appUrls } from '@/modules/core/lib/routes';
import type { PracticeSet } from '@/modules/practice/types';
import { PRACTICE_PAGES, teasPracticePath, type PracticeSlug } from '../../lib/practice-pages';
import { FaqList } from '../faq';
import { QuizView } from './quiz-view';
import { PracticeSessionProvider, SignUpLink } from './session';
import '../../styles/base.css';
import '../../styles/practice.css';
import '../../styles/extras.css';
import '../../styles/fonts.css';

interface PracticePageProps {
  readonly slug: PracticeSlug;
  readonly set: PracticeSet;
  /** The practice pages that have questions. */
  readonly links: readonly { readonly slug: PracticeSlug; readonly label: string }[];
  readonly sold: boolean;
}

const EXAM = '/pre-nursing/teas-7';

export function PracticePageView({ slug, set, links, sold }: PracticePageProps) {
  const copy = PRACTICE_PAGES[slug];
  const count = set.question_count;
  const questions = [
    { question: 'How many free questions are included?', answer: `Each subject preview includes ${count} questions. You can also take the mixed-subject preview for practice across all four TEAS subjects.` },
    { question: 'What is the difference between Tutor and Exam Mode?', answer: `Tutor Mode shows the correct answer and explanation after each question. Exam Mode saves your responses and displays a score and performance summary after all ${count} questions.` },
    { question: 'Is this an official ATI TEAS test?', answer: 'No. This is an independent PrepFio sample practice experience, not an official ATI exam or a prediction of your official score.' },
    { question: 'Can I practice more questions after this preview?', answer: 'Yes. Explore the full TEAS preparation academy for a larger practice bank, structured lessons and mock exams.' },
  ];

  return (
    <div className="pfd pfd-practice">
      <PracticeSessionProvider key={slug} set={set}>
        <section className="practice-hero">
          <div className="shell">
            <nav className="crumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span>/</span>
              <Link href={EXAM}>ATI TEAS 7</Link>
              <span>/</span>
              <span>Free practice</span>
            </nav>
            <h1>{copy.title}</h1>
            <p>{copy.lead(count)}</p>
            <nav className="subject-links" aria-label="TEAS practice subjects">
              {links.map((link) => (
                <Link key={link.slug} href={teasPracticePath(link.slug)} aria-current={link.slug === slug ? 'page' : undefined}>
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
        </section>

        <section className="practice-area">
          <div className="shell">
            <div className="preview-notice">
              <div>
                <span className="info-dot" aria-hidden="true">i</span>
                <p>
                  This free preview contains <strong>{count} questions.</strong> Want more practice?{' '}
                  <SignUpLink className="inline-link">Sign up</SignUpLink> to unlock the full question bank.
                </p>
              </div>
            </div>
            <QuizView title={copy.label} />
          </div>
        </section>

        <section className="section seo-section">
          <div className="shell seo-grid">
            <article>
              <h2>{copy.expectTitle}</h2>
              <p>{copy.expect(count)}</p>
              <h3>Topics to practice</h3>
              <ul className="seo-list">
                {copy.topics.map((topic) => (
                  <li key={topic}>{topic}</li>
                ))}
              </ul>
              <h3>{copy.tipsTitle}</h3>
              <p>{copy.tips(count)}</p>
              <h3>More free TEAS practice tests</h3>
              <div className="more-practice">
                {links
                  .filter((link) => link.slug !== slug)
                  .map((link) => (
                    <Link key={link.slug} href={teasPracticePath(link.slug)}>{link.label} practice</Link>
                  ))}
              </div>
            </article>
            <aside className="seo-cta">
              <h3>Ready for more practice?</h3>
              <p>Unlock the full PrepFio learning experience with structured lessons, a question bank, explanations and mock exams.</p>
              {sold ? <Link className="button" href={`${EXAM}#pricing`}>Explore TEAS plans</Link> : <a className="button" href={appUrls.register}>Get started</a>}
            </aside>
          </div>
        </section>

        <section className="section faq-section">
          <div className="shell faq-grid">
            <div>
              <h2>Frequently asked questions</h2>
              <p>What you need to know about free practice.</p>
            </div>
            <FaqList className="faq-list" questions={questions} />
          </div>
        </section>

        <section className="final">
          <div className="shell final-split">
            <div>
              <h2>
                Ready to figure it out<span>?</span>
              </h2>
              <p>Build confidence for your next step toward nursing school.</p>
            </div>
            <SignUpLink className="button yellow">Get Started</SignUpLink>
          </div>
        </section>
      </PracticeSessionProvider>
    </div>
  );
}

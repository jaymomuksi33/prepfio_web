import Image from 'next/image';
import Link from 'next/link';
import { appUrls } from '@/modules/core/lib/routes';
import type { Curriculum } from '@/modules/curriculum/types';
import type { CurriculumCopy } from '../../lib/curricula';
import { listed } from '../../lib/format';
import { FaqList } from '../faq';
import { LessonSample } from './lesson-sample';
import { UnitList } from './unit-list';
import '../../styles/base.css';
import '../../styles/curriculum.css';
import '../../styles/extras.css';
import '../../styles/fonts.css';

interface CurriculumPageProps {
  readonly copy: CurriculumCopy;
  readonly curriculum: Curriculum;
  /** How many free questions this subject's practice test holds; null while there is none. */
  readonly practiceCount: number | null;
  /** Whether plans are on sale. */
  readonly sold: boolean;
}

const EXAM = '/pre-nursing/teas-7';

export function CurriculumPageView({ copy, curriculum, practiceCount, sold }: CurriculumPageProps) {
  const units = curriculum.units.filter((unit) => unit.lessons.length > 0);
  const lessons = units.reduce((total, unit) => total + unit.lessons.length, 0);
  const practice = practiceCount === null ? null : `${EXAM}/${copy.slug}-practice-test`;
  const questions = [
    { question: `What is included in the ${copy.name} curriculum?`, answer: `${lessons} structured lessons across ${listed(units.map((unit) => unit.name))}.` },
    ...(curriculum.sample
      ? [{ question: 'Can I preview a lesson before enrolling?', answer: `Yes. The sample above provides an extract from the ${curriculum.sample.title} study guide.` }]
      : []),
    ...(practice
      ? [{ question: `Can I practice ${copy.name} questions for free?`, answer: `Yes. The dedicated free ${copy.name} practice page contains ${practiceCount} sample questions in Tutor and Exam modes.` }]
      : []),
    { question: 'How do I access the full curriculum?', answer: 'Explore the TEAS 7 course plans to access the full learning experience.' },
  ];

  return (
    <div className="pfd pfd-curriculum">
      <section className="curriculum-hero">
        <div className="shell">
          <nav className="crumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <Link href={EXAM}>ATI TEAS 7</Link>
            <span>/</span>
            <span>{copy.name} curriculum</span>
          </nav>
          <div className="hero-layout">
            <div>
              <h1>
                ATI TEAS 7<br />
                <span>{copy.name} Curriculum</span>
              </h1>
              <p>{copy.lead}</p>
              <div className="hero-actions">
                <a className="button" href="#curriculum">Explore lessons</a>
                {practice ? <Link className="button outline" href={practice}>Try free {copy.word} practice</Link> : null}
              </div>
            </div>
            <div className="hero-summary">
              <div>
                <strong>{units.length}</strong>
                <span>Curriculum units</span>
              </div>
              <div>
                <strong>{lessons}</strong>
                <span>Structured lessons</span>
              </div>
              <div className="summary-bottom">{units.map((unit) => unit.name).join(' · ')}</div>
            </div>
          </div>
        </div>
      </section>

      <section className="section curriculum-section" id="curriculum">
        <div className="shell curriculum-grid">
          <div>
            <UnitList units={units} sample={curriculum.sample} />
          </div>
          <aside className="course-aside">
            <div className="aside-panel">
              <h3>Study with PrepFio</h3>
              <p>Work through each subject at your own pace and put your understanding into practice.</p>
              <ul className="checklist">
                {['Structured study guides', 'Illustrations and diagrams', 'Worked examples', 'Key takeaways', 'Practice questions'].map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              {sold ? <Link className="button" href={`${EXAM}#pricing`}>Explore TEAS plans</Link> : <a className="button" href={appUrls.register}>Get started</a>}
            </div>
            {practice ? (
              <div className="side-practice">
                <h3>Test your understanding</h3>
                <p>Try {practiceCount} free {copy.word} questions in Tutor or Exam Mode.</p>
                <Link className="text-link" href={practice}>Try free practice</Link>
              </div>
            ) : null}
          </aside>
        </div>
      </section>

      {curriculum.sample ? <LessonSample sample={curriculum.sample} subject={copy.name} /> : null}

      {practice ? (
        <section className="section">
          <div className="shell practice-banner">
            <div>
              <h2>Put your {copy.word} knowledge into practice.</h2>
              <p>Answer {practiceCount} free questions with detailed Tutor Mode explanations or test yourself in Exam Mode.</p>
            </div>
            <Link className="button" href={practice}>Free {copy.word} practice test</Link>
          </div>
        </section>
      ) : null}

      <section className="section seo-section">
        <div className="shell text-grid">
          <div>
            <h2>Preparing for ATI TEAS 7 {copy.name}</h2>
            <p>{copy.preparing}</p>
            <p>Combine the study guides with question practice. Review explanations for missed questions and revisit the corresponding lessons to build a stronger understanding.</p>
          </div>
          <div>
            <h3>Explore the TEAS program</h3>
            <p>Explore the other subjects, learning experience and course access.</p>
            <Link className="text-link" href={EXAM}>View ATI TEAS 7 course</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell faq-layout">
          <div>
            <h2>Frequently asked questions</h2>
            <p>About the PrepFio {copy.name} curriculum.</p>
          </div>
          <FaqList className="faq-list" questions={questions} />
        </div>
      </section>

      <section className="closing">
        <div className="shell cta-banner">
          <Image src="/images/design/mountain.webp" alt="" width={145} height={105} />
          <div>
            <h2>Ready to figure it out?</h2>
            <p>Build confidence for your next step toward nursing school.</p>
          </div>
          {sold ? <Link className="button yellow" href={`${EXAM}#pricing`}>Get Started</Link> : <a className="button yellow" href={appUrls.register}>Get Started</a>}
        </div>
      </section>
    </div>
  );
}

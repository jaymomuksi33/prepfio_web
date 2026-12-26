import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import type { LiveProgram } from '@/modules/catalog/types';
import { appUrls } from '@/modules/core/lib/routes';
import type { PracticeProgram } from '@/modules/practice/types';
import { linkedSubjectPath, type ExamPage } from '../../lib/exams';
import { cardPrice, inWords } from '../../lib/format';
import type { MarketingProof } from '../../lib/proof';
import { FaqList } from '../faq';
import { Icon, type IconName } from '../icon';
import { Tabs } from '../tabs';
import { Experience } from './experience';
import { FioQuiz } from './fio-quiz';
import { OutcomeReviews } from './outcome-reviews';
import '../../styles/teas.css';
import '../../styles/exam.css';
import '../../styles/extras.css';
import '../../styles/fonts.css';

interface ExamPageViewProps {
  readonly page: ExamPage;
  /** The program as the app publishes it; null while the app cannot be reached. */
  readonly program: LiveProgram | null;
  /** The free practice the app offers for it, or null. */
  readonly practice: PracticeProgram | null;
  readonly proof: MarketingProof;
  /** A block in the site's own style, placed after the sample question; the design's styles would undo it inside them. */
  readonly afterQuiz?: ReactNode;
}

const FIO_STEPS = [
  ['F', 'Find', 'Identify what the question is asking and the key information provided.'],
  ['I', 'Identify', 'Recognize the relevant concepts, clues and reasoning.'],
  ['O', 'Optimize', 'Evaluate the choices and select the best-supported answer.'],
] as const;

export function practicePath(page: ExamPage): string {
  return page.key === 'teas' ? `${page.path}/free-practice-test` : `${page.path}/practice`;
}

/** The design writes the subject in lower case on its button, except the language. */
function buttonName(page: ExamPage, subject: string): string {
  return page.key === 'teas' && /english/i.test(subject) ? 'English' : subject.toLowerCase();
}

function Subjects({ page, program }: { page: ExamPage; program: LiveProgram }) {
  return (
    <section id="curriculum" className="section wrap">
      <div className="heading">
        <h2><span className="brand-underline">{page.curriculumTitle}</span></h2>
        <p>{page.curriculumText(inWords(program.subjects.length))}</p>
      </div>
      <Tabs
        label={`${page.name} subjects`}
        listClassName="tabs subject-tabs"
        panelClassName="subject-panel"
        tabs={program.subjects.map((subject) => {
          const copy = page.subjects.find((entry) => entry.match.test(subject.name));
          const path = linkedSubjectPath(page, subject);

          return {
            key: subject.slug,
            label: copy?.tab ?? subject.name,
            panel: (
              <>
                <div>
                  <h3>{subject.name}</h3>
                  {copy ? <p>{copy.description}</p> : null}
                  {subject.topics.length > 0 ? (
                    <ul className="checks">
                      {subject.topics.slice(0, 4).map((topic) => (
                        <li key={topic.slug}>{topic.name}</li>
                      ))}
                    </ul>
                  ) : null}
                  {path ? (
                    <Link className="btn secondary" href={path}>Explore {buttonName(page, subject.name)} curriculum</Link>
                  ) : null}
                </div>
                <div className="subject-art">
                  <Image src={`/images/design/${copy?.image ?? 'books'}.webp`} alt="" width={320} height={250} />
                </div>
              </>
            ),
          };
        })}
      />
    </section>
  );
}

function Outcomes({ page, proof }: { page: ExamPage; proof: MarketingProof }) {
  const reviews = proof.reviews.filter((review) => review.exam === page.service);
  const stats = [
    { value: proof.studentsServed, label: 'Students served across PrepFio' },
    { value: proof.passRate, label: `${page.short} pass rate` },
    { value: proof.studentRating, label: 'Student rating' },
  ].filter((stat) => stat.value !== '');

  if (stats.length === 0 && proof.passGuarantee === '' && reviews.length === 0) {
    return null;
  }

  return (
    <section className="outcomes section">
      <div className="wrap">
        <div className="heading">
          <h2><span className="brand-underline">Be ready for your next chapter.</span></h2>
          <p>Student success is what we work toward, from your first lesson to exam day.</p>
        </div>
        {stats.length > 0 ? (
          <div className="outcome-stats">
            {stats.map((stat) => (
              <div key={stat.label}>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        ) : null}
        {proof.passGuarantee ? (
          <div className="guarantee">
            <span className="guarantee-mark">✓</span>
            <div>
              <h3>Our pass guarantee</h3>
              <p>{proof.passGuarantee}</p>
            </div>
          </div>
        ) : null}
        {reviews.length > 0 ? <OutcomeReviews reviews={reviews} /> : null}
      </div>
    </section>
  );
}

function Pricing({ page, program }: { page: ExamPage; program: LiveProgram }) {
  // The design singles out the middle of its three plans.
  const singled = program.plans.length === 3 ? 1 : -1;

  return (
    <section id="pricing" className="section wrap">
      <div className="heading">
        <h2><span className="brand-underline">Choose your time to prepare.</span></h2>
        <p>{page.pricingText}</p>
      </div>
      <div className="plans">
        {program.plans.map((plan, index) => (
          <article key={plan.name} className={index === singled ? 'preferred' : undefined}>
            {index === singled ? <div className="popular">Recommended</div> : null}
            <h3>{plan.name}</h3>
            {plan.description ? <p>{plan.description}</p> : null}
            <div className="price">{cardPrice(plan.price)}</div>
            <small>{plan.interval} of access</small>
            <a className={index === singled ? 'btn' : 'btn secondary'} href={plan.checkout_url}>Choose {plan.name}</a>
          </article>
        ))}
      </div>
      <div className="included">
        <h3>Everything included in every plan.</h3>
        <ul className="checks">
          {page.included.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function ExamPageView({ page, program, practice, proof, afterQuiz = null }: ExamPageViewProps) {
  const sold = program !== null && program.plans.length > 0;
  const subjects = program?.subjects ?? [];
  const facts: ReadonlyArray<{ icon: IconName; title: string; text: string } | false> = [
    subjects.length > 0 && { icon: 'layers', title: `${subjects.length} ${page.subjectNoun}`, text: page.factNote },
    (program?.counts.lessons ?? 0) > 0 && { icon: 'book', title: 'Structured lessons', text: page.lessonsNote },
    (program?.counts.questions ?? 0) > 0 && { icon: 'target', title: page.practiceTitle, text: 'Understand every answer' },
    (program?.counts.questions ?? 0) > 0 && { icon: 'cap', title: 'Mock exams', text: page.mockNote },
  ];
  const questions = [
    ...page.questions.slice(0, 2),
    ...(practice ? [page.tryQuestion] : []),
    ...page.questions.slice(2, -1),
    ...(proof.passGuarantee ? [{ question: 'Do you offer a pass guarantee?', answer: proof.passGuarantee }] : []),
    ...page.questions.slice(-1),
  ];
  const getStarted = sold ? '#pricing' : appUrls.register;

  return (
    <>
      <div className={page.theme}>
        <section className="hero">
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <nav className="crumb" aria-label="Breadcrumb">
                <Link href="/">Home</Link> / {page.name}
              </nav>
              <h1>
                {page.title}
                <br />
                <span>
                  {page.titleAccent[0]}
                  <br className="desktop" /> {page.titleAccent[1]}
                </span>
              </h1>
              <p>{page.lead}</p>
              <div className="actions">
                {sold ? (
                  <a className="btn" href="#pricing">Explore plans</a>
                ) : (
                  <a className="btn" href={appUrls.register}>Get started</a>
                )}
                {practice ? <Link className="btn secondary" href={practicePath(page)}>Try free practice</Link> : null}
              </div>
              {proof.studentsServed ? (
                <div className="mini-proof">
                  <span className="note-icon" style={{ width: 25, height: 25, fontSize: 12 }}>✓</span>
                  <span><b>{proof.studentsServed}</b> students served across PrepFio</span>
                </div>
              ) : null}
            </div>
            <div className="hero-visual">
              <Image className="hero-photo" src="/images/design/student-cutout.webp" alt="Smiling nursing student in blue scrubs holding a tablet" width={640} height={780} loading="eager" fetchPriority="high" sizes="(max-width: 850px) 80vw, 480px" />
              <div className="hero-note">
                <span className="note-icon">✓</span>
                <div>
                  <strong>Learn. Practice. Improve.</strong>
                  <small>{page.heroNote}</small>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="facts">
          <div className="wrap factgrid" data-count={facts.filter(Boolean).length}>
            {facts.map((fact) =>
              fact ? (
                <div key={fact.title}>
                  <Icon name={fact.icon} className="brand-icon" />
                  <span>
                    <strong>{fact.title}</strong>
                    <small>{fact.text}</small>
                  </span>
                </div>
              ) : null,
            )}
          </div>
        </div>

        {program && subjects.length > 0 ? <Subjects page={page} program={program} /> : null}

        <section className="section experience" id="experience">
          <div className="wrap">
            <div className="heading left">
              <h2>A smarter way to prepare.</h2>
              <p>{page.experienceText}</p>
            </div>
            <Experience exam={page.key} course={page.name} tools={page.tools} />
          </div>
        </section>

        <section id="fio" className="section wrap">
          <div className="fio-grid">
            <div className="fio-copy">
              <div className="kicker">THE PREPFIO METHOD</div>
              <h2>
                Don&apos;t just memorize.
                <br />
                <span>Figure it out.</span>
              </h2>
              <p>{page.quizIntro}</p>
              <div className="fio-steps">
                {FIO_STEPS.map(([letter, title, text]) => (
                  <div key={letter}>
                    <b>{letter}</b>
                    <span>
                      <strong>{title}</strong>
                      <small>{text}</small>
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <FioQuiz quiz={page.quiz} />
          </div>
        </section>
      </div>
      {afterQuiz}
      <div className={page.theme}>

        <Outcomes page={page} proof={proof} />

        {program && sold ? <Pricing page={page} program={program} /> : null}

        <section id="faq" className="section faq">
          <div className="wrap faq-grid">
            <div>
              <h2>
                Questions?
                <br />
                <span className="brand-underline">We&apos;ve got you.</span>
              </h2>
              <p>Everything you need to know before getting started.</p>
            </div>
            <FaqList className="accordions" questions={questions} />
          </div>
        </section>

        <section className="final">
          <div className="wrap final-grid">
            <Image className="final-art" src="/images/design/mountain.webp" alt="" width={145} height={105} />
            <div>
              <h2>Ready to figure it out<span>?</span></h2>
              <p>{page.closing}</p>
            </div>
            <a className="btn yellow" href={getStarted}>Start preparing</a>
          </div>
        </section>
      </div>
    </>
  );
}

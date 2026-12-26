import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import type { LiveCatalog } from '@/modules/catalog/types';
import { listed } from '../../lib/format';
import { isReleased } from '../../lib/released';
import { FaqList } from '../faq';
import { FioExamples, RecallExample, type Example } from './examples';
import '../../styles/exam.css';
import '../../styles/fio.css';
import '../../styles/extras.css';
import '../../styles/fonts.css';

const EXAMS = [
  { key: 'teas', service: 'teas-7', name: 'ATI TEAS 7', short: 'TEAS 7', href: '/pre-nursing/teas-7', text: 'Nursing school entrance exam preparation' },
  { key: 'hesi', service: 'hesi-a2', name: 'HESI A2', short: 'HESI A2', href: '/pre-nursing/hesi-a2', text: 'Nursing school entrance exam preparation' },
  { key: 'nclex', service: 'nclex-rn', name: 'NCLEX-RN', short: 'NCLEX-RN', href: '/nclex-rn', text: 'Registered nurse licensure preparation' },
] as const;

const EXAMPLES: readonly Example[] = [
  {
    key: 'teas',
    tab: 'ATI TEAS 7',
    subject: 'Reading · Inference',
    question: 'The library extended its opening hours during exam week because many students requested more time to study. Which conclusion is best supported by the passage?',
    options: ['The library permanently changed its schedule.', 'Students needed additional study time during exam week.', 'Every student prefers studying in the library.', 'The library was previously closed during exams.'],
    correct: 1,
    why: 'The request for more study time directly supports this conclusion. The passage does not establish the other claims.',
    find: 'The question asks for the conclusion best supported by the passage, not a fact you already know.',
    identify: 'The key clues are “during exam week” and students requesting “more time to study.”',
    optimize: 'Choose the conclusion about additional study time. The other choices add details the passage does not establish.',
  },
  {
    key: 'hesi',
    tab: 'HESI A2',
    subject: 'Mathematics · Percentages',
    question: 'A student completes 35% of a 120-question practice set on Monday and 25% on Tuesday. How many questions remain?',
    options: ['36 questions', '48 questions', '72 questions', '84 questions'],
    correct: 1,
    why: 'The student has completed 60% of the set. The remaining 40% of 120 is 48 questions.',
    find: 'Find the number of questions remaining. The total is 120; the completed portions are 35% and 25%.',
    identify: 'Combine the completed portions: 35% + 25% = 60%. The remaining percentage is 100% − 60% = 40%.',
    optimize: 'Calculate 0.40 × 120 = 48. Check that 48 remaining plus 72 completed equals 120.',
  },
  {
    key: 'nclex',
    tab: 'NCLEX-RN',
    subject: 'Management of care · Documentation',
    question: 'A nurse is reviewing a note about a client’s behavior. Which statement is the most objective?',
    options: ['The client was being difficult.', 'The client seemed to be seeking attention.', 'The client said, “I do not want to talk right now.”', 'The client was clearly in a bad mood.'],
    correct: 2,
    why: 'The direct quotation records what the client said without making an assumption about motivation or mood.',
    find: 'The question asks for the most objective statement, not the nurse’s interpretation of the client.',
    identify: 'Objective documentation uses observable facts or direct quotations rather than subjective judgments.',
    optimize: 'Choose the direct quotation. The other choices assign motives or subjective descriptions without supporting evidence.',
  },
];

const STEPS = [
  { letter: 'F', title: 'Find', text: 'Identify what the question is asking and the key information provided.', points: ['Read the question carefully.', 'Separate relevant details from distractions.', 'Locate the task or outcome you need.'] },
  { letter: 'I', title: 'Identify', text: 'Recognize the relevant concepts, clues, and reasoning needed to solve the problem.', points: ['Connect clues to what you have learned.', 'Choose the appropriate reasoning or calculation.', 'Work through the relationships.'] },
  { letter: 'O', title: 'Optimize', text: 'Evaluate the available answer choices and select the best-supported answer.', points: ['Compare the plausible choices.', 'Eliminate unsupported alternatives.', 'Check your answer against the question.'] },
] as const;

const LEARNING: ReadonlyArray<{ title: string; text: string; icon: ReactNode }> = [
  { title: 'Learn', text: 'Build the knowledge you need through structured lessons.', icon: <path d="M12 5v16M2 4c4-1 7 0 10 2 3-2 6-3 10-2v15c-4-1-7 0-10 2-3-2-6-3-10-2z" /> },
  { title: 'Practice', text: 'Apply that knowledge to exam-style questions and receive explanations.', icon: <path d="m3 17 5 4 13-13M3 5h10M3 10h6" /> },
  { title: 'Review', text: 'Revisit mistakes and understand the reasoning you missed.', icon: <path d="M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5M12 7v5l4 2" /> },
];

export function FioPageView({ catalog }: { catalog: LiveCatalog | null }) {
  const exams = EXAMS.filter((exam) => isReleased(catalog, exam.service));
  const examples = EXAMPLES.filter((example) => exams.some((exam) => exam.key === example.key));
  const names = listed(exams.map((exam) => exam.short));
  const questions = [
    { question: 'What does FIO stand for?', answer: 'Find, Identify, Optimize. FIO is PrepFio’s method for breaking down questions that benefit from reasoning.' },
    { question: 'Do I need to use FIO for every question?', answer: 'No. A direct factual question may only need a brief explanation. FIO is used when identifying clues, connecting concepts and comparing answers adds meaningful value.' },
    { question: 'Does FIO replace learning the exam content?', answer: 'No. FIO gives you a way to reason with what you know. You still need to learn the concepts, practice and review your mistakes.' },
    { question: 'Can I use FIO across different exams?', answer: `Yes. The method can help you approach reasoning-based questions in ${names}. The content and question formats differ across exams.` },
    { question: 'What if I get a question wrong?', answer: 'Review the explanation, identify what you missed and revisit the relevant concept. The goal is to understand why an answer is correct, not just remember it.' },
  ];

  return (
    <div className="pfd-exam pfd-fio">
      <section className="hero method-hero">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <nav className="crumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link> / FIO Method
            </nav>
            <h1>Don’t just memorize.<br /><span>Figure it out.</span></h1>
            <p>The FIO™ method is PrepFio’s approach to breaking down questions that require reasoning. Understand what’s being asked, recognize the clues, and choose the best-supported answer.</p>
            <div className="actions">
              <a className="btn" href="#examples">Try the FIO method</a>
              <a className="btn secondary" href="#method">How it works</a>
            </div>
          </div>
          <div className="method-hero-visual">
            <div className="hero-framework">
              <div className="framework-head">
                <span>Figure It Out™</span>
                <span className="framework-kicker">A way to think</span>
              </div>
              {[['F', 'Find', 'What is the question asking?'], ['I', 'Identify', 'Which concepts and clues matter?'], ['O', 'Optimize', 'Which answer is best supported?']].map(([letter, title, text]) => (
                <div className="framework-row" key={letter}>
                  <b>{letter}</b>
                  <div>
                    <strong>{title}</strong>
                    <small>{text}</small>
                  </div>
                </div>
              ))}
              <div className="framework-foot">Think it through. <strong>Understand the why.</strong></div>
            </div>
          </div>
        </div>
      </section>

      <section className="section wrap" id="method">
        <div className="heading">
          <h2><span className="brand-underline">Three steps. One clear approach.</span></h2>
          <p>FIO helps make the thinking behind an answer easier to understand.</p>
        </div>
        <div className="method-steps">
          {STEPS.map((step) => (
            <article key={step.letter}>
              <div className="step-title">
                <b className="method-letter">{step.letter}</b>
                <h3>{step.title}</h3>
              </div>
              <p>{step.text}</p>
              <ul className="step-list">
                {step.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="section experience" id="examples">
        <div className="wrap">
          <div className="heading">
            <h2>See FIO <span className="brand-underline">in action.</span></h2>
            <p>Choose an exam, try the question, and reveal the reasoning behind the answer.</p>
          </div>
          <FioExamples examples={examples} />
        </div>
      </section>

      <section className="section wrap" id="when">
        <div className="fio-grid when-grid">
          <div className="fio-copy">
            <h2>Not every question<br /> needs <span>FIO.</span></h2>
            <p>Some questions test straightforward knowledge. Others require interpretation, calculation, or judgment. We use the explanation that fits the question, rather than forcing every answer into three steps.</p>
            <div className="use-list">
              <div>
                <strong>Use FIO when reasoning matters.</strong>
                <p>For questions that require you to connect clues, solve a problem, or evaluate competing choices.</p>
              </div>
              <div>
                <strong>Keep it simple when recall is enough.</strong>
                <p>For direct factual questions, a clear and concise explanation may be all you need.</p>
              </div>
            </div>
          </div>
          <RecallExample />
        </div>
      </section>

      <section className="section learning" id="learning">
        <div className="wrap">
          <div className="heading">
            <h2><span className="brand-underline">Built into the way you learn.</span></h2>
            <p>FIO connects what you learn in lessons with how you approach practice and review.</p>
          </div>
          <div className="learning-line">
            {LEARNING.map((item) => (
              <article key={item.title}>
                <span className="learning-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">{item.icon}</svg>
                </span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section wrap" id="exams">
        <div className="heading">
          <h2>Put FIO into practice.</h2>
          <p>Choose the exam you are preparing for.</p>
        </div>
        <div className="exam-links" data-count={exams.length}>
          {exams.map((exam) => (
            <Link key={exam.key} href={exam.href}>
              <h3>{exam.name}</h3>
              <p>{exam.text}</p>
              <span>Explore {exam.short}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="section faq" id="faq">
        <div className="wrap faq-grid">
          <div>
            <h2>Questions?<br /><span className="brand-underline">We’ve got you.</span></h2>
            <p>Learn more about our approach to reasoning.</p>
          </div>
          <FaqList className="accordions" questions={questions} />
        </div>
      </section>

      <section className="final">
        <div className="wrap final-grid">
          <Image className="final-art" src="/images/design/mountain.webp" alt="" width={145} height={105} />
          <div>
            <h2>Ready to figure it out<span>?</span></h2>
            <p>Build understanding with PrepFio’s exam preparation academy.</p>
          </div>
          <a className="btn yellow" href="#exams">Explore exam prep</a>
        </div>
      </section>
    </div>
  );
}

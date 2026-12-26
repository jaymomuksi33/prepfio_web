import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import type { LiveCatalog } from '@/modules/catalog/types';
import type { MarketingProof } from '../../lib/proof';
import { isReleased } from '../../lib/released';
import '../../styles/exam.css';
import '../../styles/about.css';
import '../../styles/extras.css';
import '../../styles/fonts.css';

const PROGRAMS = [
  { service: 'teas-7', name: 'ATI TEAS 7', short: 'TEAS 7', href: '/pre-nursing/teas-7', stage: 'Nursing school admission', text: 'Prepare across reading, mathematics, science and English language usage.' },
  { service: 'hesi-a2', name: 'HESI A2', short: 'HESI A2', href: '/pre-nursing/hesi-a2', stage: 'Nursing school admission', text: 'Build your foundation across the subjects required by your nursing program.' },
  { service: 'nclex-rn', name: 'NCLEX-RN', short: 'NCLEX-RN', href: '/nclex-rn', stage: 'Registered nurse licensure', text: 'Prepare for licensure with nursing concepts and clinical judgment practice.' },
] as const;

const VALUES: ReadonlyArray<{ title: string; text: string; icon: ReactNode }> = [
  { title: 'Understanding first', text: 'Learning is more than remembering an answer. We believe students should understand why it is correct.', icon: <path d="M9 18h6m-5 4h4M8 15a6 6 0 1 1 8 0c-1 .8-1 1.6-1 2H9c0-.4 0-1.2-1-2Z" /> },
  { title: 'Clarity over complexity', text: 'Preparation should be easy to navigate, with clear lessons, relevant practice and a purposeful study path.', icon: <path d="M3 12h8m-8 6h13M3 6h18m-6 6 3 3 4-5" /> },
  { title: 'Progress with purpose', text: 'Meaningful feedback helps students identify gaps, learn from mistakes and focus on what matters next.', icon: <path d="M3 20h18M5 17l5-5 4 3 6-8M15 7h5v5" /> },
];

const APPROACH = [
  ['Structured learning', 'Courses organized around exam-relevant subjects, topics and concepts.'],
  ['Practice with clear explanations', 'Questions designed to connect knowledge to application, with FIO breakdowns where useful.'],
  ['Continuous improvement', 'Content review, student feedback and performance insights inform how we improve the learning experience.'],
] as const;

const STEPS = [
  ['F', 'Find', 'Identify what the question is asking and the key information provided.'],
  ['I', 'Identify', 'Recognize the relevant concepts, clues, and reasoning needed to solve the problem.'],
  ['O', 'Optimize', 'Evaluate the available answer choices and select the best-supported answer.'],
] as const;

export function AboutPageView({ catalog, proof }: { catalog: LiveCatalog | null; proof: MarketingProof }) {
  const programs = PROGRAMS.filter((program) => isReleased(catalog, program.service));
  const licensure = programs.some((program) => program.service === 'nclex-rn');
  const proofs = [
    ...(proof.studentsServed ? [{ title: proof.studentsServed, text: 'Students served across PrepFio', stat: true }] : []),
    ...(licensure ? [{ title: 'From admission to licensure', text: 'Preparation for the next step in nursing', stat: false }] : []),
    { title: 'Learn beyond the answer', text: 'Our Figure It Out™ philosophy', stat: false },
  ];

  return (
    <div className="pfd-exam pfd-about">
      <section className="hero about-hero">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <nav className="crumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link> / About Us
            </nav>
            <h1>
              Helping future nurses
              <br />
              <span>figure it out.</span>
            </h1>
            <p>We’re PrepFio, an independent nursing exam preparation academy. We help students learn with understanding, practice with purpose, and take the next step toward their nursing careers.</p>
            <div className="actions">
              <a className="btn" href="#story">Get to know us</a>
              <a className="btn secondary" href="#exams">Explore our programs</a>
            </div>
          </div>
          <div className="about-hero-art">
            <Image src="/images/design/hero-student.webp" alt="Illustrative photograph of a nursing student in blue scrubs studying" width={900} height={700} loading="eager" fetchPriority="high" sizes="(max-width: 850px) 100vw, 560px" />
            <div className="accent-line" />
          </div>
        </div>
      </section>

      <div className="about-proof">
        <div className="wrap proof-grid" data-count={proofs.length}>
          {proofs.map((item) => (
            <div key={item.text} className={item.stat ? 'proof-stat' : undefined}>
              <strong>{item.title}</strong>
              <span>{item.text}</span>
            </div>
          ))}
        </div>
      </div>

      <section className="section wrap story-grid" id="story">
        <div className="story-photo">
          <Image src="/images/design/student.webp" alt="Illustrative photograph of a nursing student studying with a laptop and notebook" width={800} height={900} sizes="(max-width: 850px) 100vw, 480px" />
        </div>
        <div className="story-copy">
          <h2>Why we built <span className="brand-underline">PrepFio.</span></h2>
          <p>Preparing for a nursing exam can feel overwhelming. Knowing what to study, where to start, and whether you truly understand the material is often as difficult as the exam itself.</p>
          <p>PrepFio was built around a simple belief: exam preparation should help students understand, not just memorize. We bring lessons, practice questions, mock exams and study guidance together so learners can approach preparation with a clear sense of direction.</p>
          <p>Our name reflects that belief. <strong>Prep</strong> is preparation. <strong>FIO</strong> means Figure It Out: a reminder that learning is about making sense of the material and building the confidence to apply it.</p>
          <Link className="text-link" href="/fio-method">Discover the FIO method</Link>
        </div>
      </section>

      <section className="section about-purpose">
        <div className="wrap purpose-grid">
          <article>
            <h2>Our mission.</h2>
            <p>Make nursing exam preparation clear, accessible and meaningful by helping students build the knowledge, reasoning skills and confidence to move forward.</p>
          </article>
          <article>
            <h2>Our vision.</h2>
            <p>Become a trusted learning companion throughout the nursing journey, from preparing for admission to preparing for professional licensure and beyond.</p>
          </article>
        </div>
      </section>

      <section className="section wrap" id="values">
        <div className="heading">
          <h2>What we <span className="brand-underline">stand for.</span></h2>
          <p>These principles guide the way we build PrepFio.</p>
        </div>
        <div className="value-grid">
          {VALUES.map((value) => (
            <article key={value.title}>
              <span className="value-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">{value.icon}</svg>
              </span>
              <h3>{value.title}</h3>
              <p>{value.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section experience" id="approach">
        <div className="wrap approach-grid">
          <div className="approach-copy">
            <h2>Thoughtfully built.<br /><span className="brand-underline">Learner focused.</span></h2>
            <p>PrepFio is designed as a complete learning academy, not just a collection of practice questions.</p>
            <div className="approach-list">
              {APPROACH.map(([title, text]) => (
                <div key={title}>
                  <span className="note-icon">✓</span>
                  <div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="approach-fio">
            <h3>Our approach to reasoning.</h3>
            <p>When a question needs more than recall, FIO provides a way to think it through.</p>
            <div className="fio-steps">
              {STEPS.map(([letter, title, text]) => (
                <div key={letter}>
                  <b>{letter}</b>
                  <span>
                    <strong>{title}</strong>
                    <small>{text}</small>
                  </span>
                </div>
              ))}
            </div>
            <Link className="btn secondary" href="/fio-method">Explore the FIO method</Link>
          </div>
        </div>
      </section>

      <section className="section wrap" id="exams">
        <div className="heading">
          <h2>With you on your <span className="brand-underline">nursing journey.</span></h2>
          <p>
            {licensure
              ? 'Whether you’re preparing for nursing school or your licensure exam, choose the program for your next step.'
              : 'As you prepare for nursing school, choose the program for your next step.'}
          </p>
        </div>
        <div className="journey-grid" data-count={programs.length}>
          {programs.map((program) => (
            <article key={program.name}>
              <span className="journey-stage">{program.stage}</span>
              <h3>{program.name}</h3>
              <p>{program.text}</p>
              <Link className="text-link" href={program.href}>Explore {program.short}</Link>
            </article>
          ))}
        </div>
      </section>

      <section className="final">
        <div className="wrap final-grid">
          <Image className="final-art" src="/images/design/mountain.webp" alt="" width={145} height={105} />
          <div>
            <h2>Ready to figure it out<span>?</span></h2>
            <p>Your future in nursing starts with the next step.</p>
          </div>
          <a className="btn yellow" href="#exams">Explore our programs</a>
        </div>
      </section>
    </div>
  );
}

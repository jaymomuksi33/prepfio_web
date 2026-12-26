import Image from 'next/image';
import Link from 'next/link';
import type { LiveCatalog, LiveProgram } from '@/modules/catalog/types';
import { programForService } from '@/modules/courses/lib/service-availability';
import { cardPrice, listed } from '../../lib/format';
import type { MarketingProof } from '../../lib/proof';
import { isReleased } from '../../lib/released';
import { FaqList, type Question } from '../faq';
import { Icon } from '../icon';
import { ReviewCard, ReviewCarousel } from '../reviews';
import { Tabs } from '../tabs';
import { ProductDemo } from './product-demo';
import '../../styles/base.css';
import '../../styles/extras.css';
import '../../styles/fonts.css';

/** The exams of the design. Subjects are what the app teaches; these stand in only while it cannot be reached. */
const EXAMS = [
  {
    key: 'teas',
    service: 'teas-7',
    name: 'ATI TEAS 7',
    short: 'TEAS 7',
    href: '/pre-nursing/teas-7',
    tone: 'blue',
    intro: 'Build the knowledge and confidence you need across all four TEAS exam subjects.',
    subjects: ['Science', 'Mathematics', 'Reading', 'English and Language Usage'],
    image: 'books',
  },
  {
    key: 'hesi',
    service: 'hesi-a2',
    name: 'HESI A2',
    short: 'HESI A2',
    href: '/pre-nursing/hesi-a2',
    tone: 'lavender',
    intro: 'Prepare for your nursing program admission assessment with focused, structured learning.',
    subjects: ['Anatomy and Physiology', 'Mathematics', 'Reading Comprehension', 'Vocabulary', 'Grammar', 'Biology and Chemistry, where applicable'],
    image: 'clipboard',
  },
] as const;

const FEATURES = [
  { icon: 'book', title: 'Learn', text: 'Step-by-step lessons with visuals and clear explanations.' },
  { icon: 'target', title: 'Practice', text: 'Targeted questions with detailed explanations and feedback.' },
  { icon: 'chart', title: 'Track Progress', text: 'Measure your performance, identify weaknesses, and assess your readiness.' },
  { icon: 'calendar', title: 'Study Plan', text: 'Follow a personalized study plan and stay focused on your goals.' },
] as const;

function questions(exams: readonly string[]): Question[] {
  return [
    { question: 'What exams does PrepFio currently offer?', answer: `PrepFio offers ${listed(exams)} preparation. Choose the program that matches your school’s admission requirements.` },
    { question: 'What is the FIO™ method?', answer: 'Find what the question is asking, Identify the relevant concepts and clues, and Optimize by choosing the best-supported answer.' },
    { question: 'What’s included in a PrepFio subscription?', answer: 'The academy combines structured lessons, practice questions, mock exams, progress tracking, and study planning. Review the published plan details before enrolling.' },
    { question: 'How long do I have access to the course?', answer: 'Access depends on the selected plan. Confirm the final access period and billing terms before checkout.' },
    ...(exams.length > 1
      ? [{ question: 'Can I switch from TEAS 7 to HESI A2 later?', answer: 'Switching and upgrade policies are not yet confirmed. Contact PrepFio support before purchasing if you expect to change programs.' }]
      : []),
    { question: 'Can I use PrepFio on my phone or tablet?', answer: 'This website is designed for phones, tablets, and desktop computers. Confirm learning portal device compatibility before enrolling.' },
    { question: 'Does PrepFio include full-length mock exams?', answer: 'Full-length mock exams are part of the academy’s planned preparation experience. Check the selected program’s included features.' },
    { question: 'How do I get started?', answer: 'Choose the exam you are preparing for, then review the available access plans.' },
  ];
}

function Plans({ program }: { program: LiveProgram }) {
  // The design singles out the middle of its three plans.
  const singled = program.plans.length === 3 ? 1 : -1;

  return (
    <div className="plan-grid">
      {program.plans.map((plan, index) => (
        <article key={plan.name} className={index === singled ? 'plan popular' : 'plan'}>
          <h3>{plan.name}</h3>
          {index === singled ? <span className="tag">Recommended</span> : null}
          <div className="price">{cardPrice(plan.price)}</div>
          <p>Full access for {plan.interval}</p>
          <a className={index === singled ? 'button' : 'button outline'} href={plan.checkout_url}>
            Get Started →
          </a>
          {plan.features.length > 0 ? (
            <ul className="checklist">
              {plan.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          ) : null}
        </article>
      ))}
    </div>
  );
}

export function HomePageView({ catalog, proof }: { catalog: LiveCatalog | null; proof: MarketingProof }) {
  const exams = EXAMS.filter((exam) => isReleased(catalog, exam.service)).map((exam) => {
    const program = programForService(catalog, exam.service);

    return { ...exam, program, subjects: program?.subjects.length ? program.subjects.map((subject) => subject.name) : exam.subjects };
  });
  const names = exams.map((exam) => exam.name);
  const sold = exams.flatMap((exam) => (exam.program?.plans.length ? [{ ...exam, program: exam.program }] : []));
  const reviews = proof.reviews.filter((review) => exams.some((exam) => exam.service === review.exam));
  const trust = [
    ...(proof.studentsServed ? [{ icon: 'users' as const, title: proof.studentsServed, text: 'Students Served' }] : []),
    ...(proof.studentRating ? [{ icon: 'star' as const, title: proof.studentRating, text: 'Student Rating' }] : []),
    { icon: 'layers' as const, title: 'Complete Academy', text: 'Lessons · Practice · Mock Exams' },
    { icon: 'cap' as const, title: 'Nursing-Focused', text: 'Designed for nursing exam preparation' },
  ];

  return (
    <div className="pfd">
      <section className="hero" id="top">
        <div className="shell hero-grid">
          <div className="hero-copy">
            <p className="kicker">Nursing exam preparation academy</p>
            <h1>A smarter way to prepare for <em>nursing exams.</em></h1>
            <p>
              Structured lessons, realistic practice, and clear explanations for the {listed(names)}, built
              around the FIO™ reasoning method.
            </p>
            <div className="hero-actions">
              <a href="#courses" className="button">Choose Your Exam →</a>
              <a className="button outline" href="#experience">▶ See How It Works</a>
            </div>
          </div>
          <div className="hero-art">
            <Image src="/images/design/student-cutout.webp" alt="Smiling aspiring nurse in blue scrubs holding a tablet" width={640} height={780} loading="eager" fetchPriority="high" sizes="(max-width: 850px) 70vw, 420px" />
          </div>
          <Link className="fio-panel" id="fio" href="/fio-method">
            <h2>The FIO™ Method</h2>
            {[
              ['F', 'Find', 'Understand the question.'],
              ['I', 'Identify', 'Recognize relevant concepts and clues.'],
              ['O', 'Optimize', 'Choose the best-supported answer.'],
            ].map(([letter, title, text]) => (
              <div className="fio-step" key={letter}>
                <span className="letter">{letter}</span>
                <div>
                  <strong>{title}</strong>
                  <p>{text}</p>
                </div>
              </div>
            ))}
            <span className="fio-link">Explore the method →</span>
          </Link>
        </div>
      </section>

      <section className="trust" aria-label="PrepFio trust indicators">
        <div className="shell trust-grid" data-count={trust.length}>
          {trust.map((item) => (
            <div className="trust-item" key={item.text}>
              <Icon name={item.icon} />
              <div>
                <strong>{item.title}</strong>
                <p>{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section shell" id="courses">
        <div className="center">
          <h2><span className="under">Your complete nursing journey.</span></h2>
          <p>Your nursing career starts with the right preparation. Which exam are you preparing for?</p>
        </div>
        <Tabs
          label="Exam programs"
          listClassName="tablist"
          tabs={exams.map((exam) => ({
            key: exam.key,
            label: exam.name,
            tone: exam.tone,
            panel: (
              <article className={`program-panel ${exam.tone}`}>
                <div>
                  <h3>{exam.name} Preparation</h3>
                  <p>{exam.intro}</p>
                  <ul className="checklist">
                    {exam.subjects.map((subject) => (
                      <li key={subject}>{subject}</li>
                    ))}
                  </ul>
                  <Link className="button" href={exam.href}>Explore {exam.short} →</Link>
                </div>
                <Image src={`/images/design/${exam.image}.webp`} alt="" width={320} height={250} />
              </article>
            ),
          }))}
        />
      </section>

      <section className="section experience shell" id="experience">
        <div className="experience-grid">
          <ProductDemo />
          <div className="experience-copy">
            <p className="kicker">The learning experience</p>
            <h2>Everything you need to succeed.</h2>
            <p>A guided, structured learning experience that builds understanding, sharpens reasoning, and prepares you for exam day.</p>
            <div className="features">
              {FEATURES.map((feature) => (
                <div className="feature" key={feature.title}>
                  <Icon name={feature.icon} />
                  <div>
                    <strong>{feature.title}</strong>
                    <p>{feature.text}</p>
                  </div>
                </div>
              ))}
            </div>
            <p className="mock-note">✓ Prepare for exam day with full-length mock exams.</p>
          </div>
        </div>
      </section>

      {reviews.length > 0 ? (
        <section className="section reviews" id="success">
          <ReviewCarousel
            count={reviews.length}
            intro={
              <>
                <p className="kicker">Student stories</p>
                <h2><span className="under">Real students. Real progress.</span></h2>
                <p>See how PrepFio is helping nursing students prepare with confidence.</p>
              </>
            }
          >
            {reviews.map((review) => (
              <ReviewCard key={`${review.name}-${review.quote}`} review={review} />
            ))}
          </ReviewCarousel>
        </section>
      ) : null}

      {sold.length > 0 ? (
        <section className="section shell" id="pricing">
          <div className="pricing-layout">
            <div className="pricing-intro">
              <p className="kicker">Pricing</p>
              <h2>Choose a plan that fits your goals.</h2>
              <p>Get full access to our lessons, practice, and mock exams.</p>
            </div>
            <Tabs
              label="Pricing programs"
              listClassName="tablist pricing-tabs"
              tabs={sold.map((exam) => ({ key: exam.key, label: exam.name, panel: <Plans program={exam.program} /> }))}
            />
          </div>
        </section>
      ) : null}

      <section className="shell" id="faq">
        <div className="faq-box">
          <div className="faq-intro">
            <p className="kicker">FAQ</p>
            <h2><span className="under">Frequently asked questions.</span></h2>
            <p>Quick answers to help you get started with PrepFio.</p>
          </div>
          <FaqList className="faq-list" questions={questions(names)} />
          <Image className="faq-art" src="/images/design/faq.webp" alt="" width={200} height={200} />
        </div>
      </section>

      <section className="closing">
        <div className="shell cta-banner">
          <Image src="/images/design/mountain.webp" alt="" width={145} height={105} />
          <div>
            <h2>Ready to figure it out?</h2>
            <p>Join {proof.studentsServed ? `${proof.studentsServed} ` : ''}students preparing for their nursing exams with PrepFio.</p>
          </div>
          <a className="button yellow" href="#courses">Get Started Today →</a>
        </div>
      </section>
    </div>
  );
}

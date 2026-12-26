import { FioQuiz } from './exam/fio-quiz';
import type { Quiz } from '../lib/exams';

const FIO_STEPS = [
  ['F', 'Find', 'Identify what the question is asking and the key information provided.'],
  ['I', 'Identify', 'Recognize the relevant concepts, clues and reasoning.'],
  ['O', 'Optimize', 'Evaluate the choices and select the best-supported answer.'],
] as const;

/** The design's Figure It Out block: the three steps beside a question to try them on. */
export function FioSection({ intro, quiz }: { intro: string; quiz: Quiz }) {
  return (
    <section id="fio" className="section wrap">
      <div className="fio-grid">
        <div className="fio-copy">
          <div className="kicker">THE PREPFIO METHOD</div>
          <h2>
            Don&apos;t just memorize.
            <br />
            <span>Figure it out.</span>
          </h2>
          <p>{intro}</p>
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
        <FioQuiz quiz={quiz} />
      </div>
    </section>
  );
}

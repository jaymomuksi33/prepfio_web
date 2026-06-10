'use client';

import { ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { Slider } from '@/modules/core/components/ui/slider';
import { SignupTrigger } from '@/modules/landing/components/signup-modal/signup-trigger';
import { cn } from '@/modules/core/lib/cn';

interface ExamProfile {
  readonly topics: readonly string[];
  readonly questionsPerHour: number;
  readonly minMocks: number;
  readonly questionBank: number;
}

const EXAM_PROFILES = {
  'NCLEX-RN': {
    topics: ['Pharm', 'Med-Surg', 'OB', 'Peds', 'Mental Health', 'Leadership', 'Safety', 'Fundamentals'],
    questionsPerHour: 6.5,
    minMocks: 2,
    questionBank: 2500,
  },
  'TEAS 7': {
    topics: ['Reading', 'Math', 'Science', 'English', 'Vocabulary', 'A&P', 'Algebra', 'Reasoning'],
    questionsPerHour: 8,
    minMocks: 2,
    questionBank: 1250,
  },
  'HESI A2': {
    topics: ['Math', 'Grammar', 'Biology', 'Chemistry', 'A&P', 'Vocabulary', 'Reading', 'Physics'],
    questionsPerHour: 7.5,
    minMocks: 2,
    questionBank: 1000,
  },
  // FNP removed while NP boards aren't sold — see service-availability.ts.
  // Re-add the profile here when the Nurse Practitioner service relaunches.
} as const satisfies Record<string, ExamProfile>;

type ExamKey = keyof typeof EXAM_PROFILES;
const isExamKey = (key: string): key is ExamKey => key in EXAM_PROFILES;
const EXAMS: readonly ExamKey[] = Object.keys(EXAM_PROFILES).filter(isExamKey);

export function StudyPlanGenerator() {
  const [exam, setExam] = useState<ExamKey>('NCLEX-RN');
  const [weeks, setWeeks] = useState(8);
  const [hours, setHours] = useState(12);

  const profile = EXAM_PROFILES[exam];
  const questions = Math.min(
    profile.questionBank,
    Math.round(weeks * hours * profile.questionsPerHour),
  );
  const mocks = Math.max(profile.minMocks, Math.round(weeks / 2));
  const focusAreas = Math.min(profile.topics.length, Math.ceil(weeks / 2));

  const weekBlocks = Array.from(
    { length: Math.min(weeks, 12) },
    (_, i) => profile.topics[i % profile.topics.length],
  );

  return (
    <section id="plan" className="section">
      <div className="container space-y-10">
        <header className="space-y-3 text-center">
          <span className="eyebrow">Personalized plan</span>
          <h2 className="display-h2 mx-auto max-w-2xl">
            Your study plan, <span className="display-accent">built in 30 seconds.</span>
          </h2>
          <p className="lead mx-auto text-center">
            Tell us your exam date and weekly availability. We&apos;ll give you a day-by-day plan
            tailored to your diagnostic results.
          </p>
        </header>

        <div className="grid gap-6 rounded-3xl border border-border bg-card p-6 shadow-lg md:grid-cols-[0.85fr_1fr] md:p-10">
          <div className="space-y-6">
            <div className="space-y-2">
              <p className="font-mono text-[0.75rem] uppercase tracking-widest text-muted-foreground">
                Exam
              </p>
              <div className="flex flex-wrap gap-2">
                {EXAMS.map((x) => (
                  <button
                    key={x}
                    type="button"
                    onClick={() => setExam(x)}
                    className={cn(
                      'rounded-full border px-3 py-1.5 text-sm font-medium transition-colors',
                      exam === x
                        ? 'border-foreground bg-foreground text-background'
                        : 'border-border bg-card text-foreground hover:border-foreground/30',
                    )}
                  >
                    {x}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <p className="font-mono text-[0.75rem] uppercase tracking-widest text-muted-foreground">
                Weeks until exam <strong className="ml-2 text-foreground">{weeks}</strong>
              </p>
              <Slider
                min={2}
                max={16}
                step={1}
                value={[weeks]}
                onValueChange={(v) =>
                  setWeeks(Array.isArray(v) ? v[0] ?? 8 : v)
                }
              />
            </div>

            <div className="space-y-3">
              <p className="font-mono text-[0.75rem] uppercase tracking-widest text-muted-foreground">
                Hours per week <strong className="ml-2 text-foreground">{hours}</strong>
              </p>
              <Slider
                min={4}
                max={30}
                step={1}
                value={[hours]}
                onValueChange={(v) =>
                  setHours(Array.isArray(v) ? v[0] ?? 12 : v)
                }
              />
            </div>

            <ul className="space-y-2 rounded-2xl bg-secondary/40 p-4">
              {[
                ['Practice questions', questions.toLocaleString()],
                ['Full mock exams', mocks.toString()],
                ['Targeted focus areas', focusAreas.toString()],
              ].map(([k, v]) => (
                <li key={k} className="flex items-center justify-between text-sm">
                  <span className="text-ink-soft">{k}</span>
                  <strong className="font-display text-xl tracking-tight">{v}</strong>
                </li>
              ))}
            </ul>

            <SignupTrigger size="md" variant="primary" className="w-full sm:w-auto">
              Get my full plan
              <ArrowRight size={16} />
            </SignupTrigger>
          </div>

          <div className="rounded-2xl bg-bg-tint p-5">
            <div className="mb-4 flex items-start justify-between">
              <div>
                <p className="font-display text-xl tracking-tight">
                  {exam} · {weeks}-week plan
                </p>
                <p className="font-mono text-[0.75rem] uppercase tracking-widest text-muted-foreground">
                  {hours} hrs/wk · {questions.toLocaleString()} questions
                </p>
              </div>
              <span className="rounded-full bg-accent px-2.5 py-1 font-mono text-[0.75rem] uppercase tracking-widest text-accent-foreground">
                Preview
              </span>
            </div>

            <ul className="space-y-2">
              {weekBlocks.map((t, i) => (
                <li
                  key={i}
                  className="flex items-center gap-3 rounded-xl bg-card px-3 py-2.5 text-sm shadow-xs"
                >
                  <span className="font-mono text-[0.75rem] uppercase tracking-widest text-muted-foreground w-7">
                    W{i + 1}
                  </span>
                  <span className="w-24 truncate font-medium">{t}</span>
                  <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-secondary">
                    <span
                      className="block h-full bg-accent"
                      style={{ width: `${30 + ((i * 13) % 60)}%` }}
                    />
                  </span>
                </li>
              ))}
              {weeks > 12 ? (
                <li className="rounded-xl border border-dashed border-border px-3 py-2 text-center text-xs text-muted-foreground">
                  + {weeks - 12} more weeks
                </li>
              ) : null}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

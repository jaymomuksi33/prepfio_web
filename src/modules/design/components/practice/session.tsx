'use client';

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';
import { appUrls } from '@/modules/core/lib/routes';
import { handoffUrl, quizReducer, START_QUIZ, type QuizAction, type QuizState } from '@/modules/practice/lib/quiz';
import type { PracticeSet } from '@/modules/practice/types';

interface Session {
  readonly set: PracticeSet;
  readonly state: QuizState;
  readonly dispatch: (action: QuizAction) => void;
  /** Sign-up that keeps the mode and answers. */
  readonly signUpHref: string;
}

const SessionContext = createContext<Session | null>(null);

/** One visitor's run through a set, shared by the questions and every sign-up link on the page. */
export function PracticeSessionProvider({ set, initial = START_QUIZ, children }: { set: PracticeSet; initial?: QuizState; children: ReactNode }) {
  const [state, setState] = useState(initial);
  const dispatch = useCallback(
    (action: QuizAction) => setState((current) => quizReducer(current, action, set.questions.map((question) => question.id))),
    [set],
  );
  const session = useMemo(
    () => ({ set, state, dispatch, signUpHref: handoffUrl(set.start_url, state.mode, state.answers) }),
    [set, state, dispatch],
  );

  return <SessionContext value={session}>{children}</SessionContext>;
}

export function usePracticeSession(): Session {
  const session = useContext(SessionContext);
  if (!session) throw new Error('usePracticeSession needs a PracticeSessionProvider');

  return session;
}

export function SignUpLink({ className, children }: { className: string; children: ReactNode }) {
  const session = useContext(SessionContext);

  return (
    <a className={className} href={session?.signUpHref ?? appUrls.register}>
      {children}
    </a>
  );
}

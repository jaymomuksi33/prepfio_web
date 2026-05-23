'use client';

import { MessageSquare, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useSignupModal } from '@/modules/landing/components/signup-modal/signup-modal-context';
import { Button } from '@/modules/core/components/ui/button';

interface CourseProactiveChatTriggerProps {
  courseTitle: string;
}

const CHAT_DISMISSED_KEY = 'testavia.chat-dismissed';
const DISMISS_TTL_MS = 1000 * 60 * 60 * 24; // 24h

export function CourseProactiveChatTrigger({
  courseTitle,
}: CourseProactiveChatTriggerProps) {
  const { openModal } = useSignupModal();
  const [shown, setShown] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    let dismissed = false;
    try {
      const raw = localStorage.getItem(CHAT_DISMISSED_KEY);
      if (raw) {
        const ts = Number(raw);
        if (Number.isFinite(ts) && Date.now() - ts < DISMISS_TTL_MS) dismissed = true;
      }
    } catch {
      /* ignore */
    }
    if (dismissed) return;

    const t = window.setTimeout(() => setShown(true), 45_000);
    return () => window.clearTimeout(t);
  }, []);

  const dismiss = () => {
    setShown(false);
    try {
      localStorage.setItem(CHAT_DISMISSED_KEY, String(Date.now()));
    } catch {
      /* ignore */
    }
  };

  if (!shown) return null;

  return (
    <div
      role="dialog"
      aria-label="Chat with a Testavia educator"
      className="fixed bottom-24 right-4 z-30 w-[calc(100vw-2rem)] max-w-xs animate-in-up rounded-3xl border border-border bg-popover p-4 shadow-2xl md:bottom-20 md:right-6"
    >
      <button
        type="button"
        onClick={dismiss}
        aria-label="Dismiss"
        className="absolute right-2 top-2 rounded-full p-1.5 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
      >
        <X size={14} aria-hidden="true" />
      </button>
      <div className="flex items-start gap-3 pr-6">
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-accent text-accent-foreground">
          <MessageSquare size={16} aria-hidden="true" />
        </span>
        <div className="space-y-2">
          <p className="text-sm font-semibold leading-snug">
            Still deciding on a {courseTitle} plan?
          </p>
          <p className="text-xs text-ink-soft">
            A Testavia educator can help you pick in 2 minutes.
          </p>
          <Button size="md" variant="primary" className="mt-2 w-full" onClick={openModal}>
            Chat with us
          </Button>
        </div>
      </div>
    </div>
  );
}

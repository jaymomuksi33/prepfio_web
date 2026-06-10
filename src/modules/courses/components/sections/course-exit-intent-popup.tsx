'use client';

import { Sparkles } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/modules/core/components/ui/dialog';
import { Button } from '@/modules/core/components/ui/button';
import { Input } from '@/modules/core/components/ui/input';
import type { CourseExitIntent, CourseSlug } from '@/modules/courses/types';

interface CourseExitIntentPopupProps {
  courseSlug: CourseSlug;
  offer: CourseExitIntent;
}

const EXIT_DISMISSED_KEY = 'testavia.exit-intent-dismissed';
const DISMISS_TTL_MS = 1000 * 60 * 60 * 24 * 7; // 7 days

export function CourseExitIntentPopup({
  courseSlug,
  offer,
}: CourseExitIntentPopupProps) {
  const [open, setOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [email, setEmail] = useState('');

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (matchMedia('(pointer: coarse)').matches) return; // skip on touch — exit intent doesn't work
    let dismissed = false;
    try {
      const raw = localStorage.getItem(EXIT_DISMISSED_KEY);
      if (raw) {
        const ts = Number(raw);
        if (Number.isFinite(ts) && Date.now() - ts < DISMISS_TTL_MS) dismissed = true;
      }
    } catch {
      /* localStorage unavailable — fall through */
    }
    if (dismissed) return;

    let armed = false;
    const arm = window.setTimeout(() => {
      armed = true;
    }, 12_000); // arm after 12s on page

    const onMouseLeave = (e: MouseEvent) => {
      if (!armed) return;
      // Fires when cursor leaves the viewport from the top
      if (e.clientY <= 0 && (e.relatedTarget == null || (e.relatedTarget instanceof Element && e.relatedTarget.nodeName === 'HTML'))) {
        setOpen(true);
        document.documentElement.removeEventListener('mouseleave', onMouseLeave);
      }
    };
    document.documentElement.addEventListener('mouseleave', onMouseLeave);

    return () => {
      window.clearTimeout(arm);
      document.documentElement.removeEventListener('mouseleave', onMouseLeave);
    };
  }, []);

  const handleClose = (next: boolean) => {
    setOpen(next);
    if (!next) {
      try {
        localStorage.setItem(EXIT_DISMISSED_KEY, String(Date.now()));
      } catch {
        /* ignore */
      }
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email) return;
    // Phase 1: stub. Real wiring in Phase 2 (POST to /api/lead).
    setSubmitted(true);
    try {
      localStorage.setItem(EXIT_DISMISSED_KEY, String(Date.now()));
    } catch {
      /* ignore */
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <div className="mx-auto mb-2 grid h-12 w-12 place-items-center rounded-2xl bg-accent-soft text-accent-soft-foreground">
            <Sparkles size={20} aria-hidden="true" />
          </div>
          <DialogTitle className="text-center">{offer.headline}</DialogTitle>
          <DialogDescription className="text-center">
            {submitted
              ? "Sent — check your inbox in the next 60 seconds."
              : `Enter your email and we'll send a ${offer.discountPct}% off coupon for any ${courseSlug.replace('-', ' ')} plan.`}
          </DialogDescription>
        </DialogHeader>
        {!submitted ? (
          <form onSubmit={handleSubmit} className="space-y-3">
            <Input
              type="email"
              required
              placeholder="you@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-label="Email address"
            />
            <Button type="submit" variant="primary" className="w-full">
              {offer.offerLabel}
            </Button>
            {offer.disclaimer ? (
              <p className="text-center text-[0.75rem] text-muted-foreground">
                {offer.disclaimer}
              </p>
            ) : null}
          </form>
        ) : (
          <Button variant="ghost" className="w-full" onClick={() => handleClose(false)}>
            Got it — thanks
          </Button>
        )}
      </DialogContent>
    </Dialog>
  );
}

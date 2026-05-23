'use client';

import { ArrowRight, Check, Shield } from 'lucide-react';
import * as React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { z } from 'zod';
import { Button } from '@/modules/core/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from '@/modules/core/components/ui/dialog';
import { Input } from '@/modules/core/components/ui/input';
import { Label } from '@/modules/core/components/ui/label';
import { cn } from '@/modules/core/lib/cn';
import { useSignupModal } from './signup-modal-context';

const EXAM_OPTIONS = [
  { key: 'NCLEX-RN', sub: 'Registered Nurse' },
  { key: 'NCLEX-PN', sub: 'Practical Nurse' },
  { key: 'TEAS 7', sub: 'Nursing school entry' },
  { key: 'HESI A2', sub: 'Nursing school entry' },
  { key: 'Exit Exam', sub: 'ATI / HESI' },
  { key: 'FNP Boards', sub: 'Nurse Practitioner' },
] as const;

const DATE_OPTIONS = [
  { key: 'in 2 weeks', sub: 'Crunch time' },
  { key: 'in 1 month', sub: 'Focused sprint' },
  { key: 'in 3 months', sub: 'Full prep' },
  { key: 'not scheduled', sub: 'Exploring' },
] as const;

const signupSchema = z.object({
  exam: z.string().min(1, 'Pick an exam'),
  date: z.string().min(1, 'Pick a date'),
  email: z.email('Enter a valid email').min(1, 'Email is required'),
});

type SignupForm = z.infer<typeof signupSchema>;

export function SignupModal() {
  const { open, setOpen, closeModal } = useSignupModal();
  const [step, setStep] = React.useState(0);
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<SignupForm>({
    resolver: zodResolver(signupSchema),
    defaultValues: { exam: '', date: '', email: '' },
  });

  const data = watch();

  React.useEffect(() => {
    if (!open) {
      const t = setTimeout(() => {
        setStep(0);
        reset({ exam: '', date: '', email: '' });
      }, 280);
      return () => clearTimeout(t);
    }
  }, [open, reset]);

  const pickExam = (value: string) => {
    setValue('exam', value, { shouldValidate: true });
    setTimeout(() => setStep(1), 180);
  };

  const pickDate = (value: string) => {
    setValue('date', value, { shouldValidate: true });
    setTimeout(() => setStep(2), 180);
  };

  const onSubmit = async (values: SignupForm) => {
    const res = await fetch('/api/signup', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(values),
    });
    if (!res.ok) {
      toast.error('Something went wrong. Try again?');
      return;
    }
    toast.success(`Free ${values.exam} test on its way to ${values.email}.`);
    setStep(3);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent>
        <div className="flex items-center justify-center gap-2 pb-1">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className={cn(
                'h-1.5 rounded-full transition-all',
                step >= i ? 'w-7 bg-accent' : 'w-3 bg-border',
              )}
            />
          ))}
        </div>

        {step === 0 && (
          <div className="animate-in-up space-y-5">
            <div className="space-y-1.5 text-center sm:text-left">
              <DialogTitle>Which exam are you prepping for?</DialogTitle>
              <DialogDescription>
                Pick one — we&apos;ll personalize your free practice test.
              </DialogDescription>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {EXAM_OPTIONS.map((o) => {
                const selected = data.exam === o.key;
                return (
                  <button
                    key={o.key}
                    type="button"
                    onClick={() => pickExam(o.key)}
                    className={cn(
                      'group flex flex-col items-start gap-1 rounded-2xl border bg-card p-4 text-left transition-all hover:border-foreground/40 hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                      selected
                        ? 'border-accent ring-2 ring-accent/30'
                        : 'border-border',
                    )}
                  >
                    <span className="font-display text-lg leading-tight tracking-tight">
                      {o.key}
                    </span>
                    <span className="text-xs text-muted-foreground">{o.sub}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {step === 1 && (
          <div className="animate-in-up space-y-5">
            <div className="space-y-1.5 text-center sm:text-left">
              <DialogTitle>When&apos;s your exam?</DialogTitle>
              <DialogDescription>
                We&apos;ll build a study plan that fits. Not sure? Pick a best guess.
              </DialogDescription>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {DATE_OPTIONS.map((o) => {
                const selected = data.date === o.key;
                return (
                  <button
                    key={o.key}
                    type="button"
                    onClick={() => pickDate(o.key)}
                    className={cn(
                      'group flex flex-col items-start gap-1 rounded-2xl border bg-card p-4 text-left transition-all hover:border-foreground/40 hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                      selected ? 'border-accent ring-2 ring-accent/30' : 'border-border',
                    )}
                  >
                    <span className="font-display text-lg leading-tight tracking-tight">
                      {o.key}
                    </span>
                    <span className="text-xs text-muted-foreground">{o.sub}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {step === 2 && (
          <form onSubmit={handleSubmit(onSubmit)} className="animate-in-up space-y-5">
            <div className="space-y-1.5 text-center sm:text-left">
              <DialogTitle>One last thing.</DialogTitle>
              <DialogDescription>
                Where should we send your free practice test? (No spam — we hate it too.)
              </DialogDescription>
            </div>
            <div className="space-y-2">
              <Label htmlFor="signup-email">Email address</Label>
              <Input
                id="signup-email"
                type="email"
                autoFocus
                placeholder="you@nursingschool.edu"
                {...register('email')}
              />
              {errors.email ? (
                <p className="text-xs text-destructive">{errors.email.message}</p>
              ) : null}
            </div>
            <Button type="submit" size="lg" variant="primary" className="w-full" disabled={isSubmitting}>
              {isSubmitting ? 'Sending…' : 'Send me my free test'}
              <ArrowRight size={18} />
            </Button>
            <p className="flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
              <Shield size={12} />
              We&apos;ll never share your email. Unsubscribe any time.
            </p>
          </form>
        )}

        {step === 3 && (
          <div className="animate-in-up space-y-5 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-success/15 text-success">
              <Check size={28} />
            </div>
            <div className="space-y-1.5">
              <DialogTitle className="text-center">You&apos;re in. Welcome to Testavia.</DialogTitle>
              <DialogDescription>
                Your free <strong className="text-foreground">{data.exam}</strong> practice test is on its way to{' '}
                <strong className="text-foreground">{data.email}</strong>. Check your inbox in the next 2 minutes.
              </DialogDescription>
            </div>
            <Button size="lg" variant="primary" className="w-full" onClick={closeModal}>
              Start exploring
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

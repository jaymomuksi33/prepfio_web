import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/modules/core/components/ui/button';
import { SignupTrigger } from '@/modules/landing/components/signup-modal/signup-trigger';

export function FinalCta() {
  return (
    <section className="section">
      <div className="container">
        <div
          className="relative isolate overflow-hidden rounded-[2rem] border border-border p-10 text-center md:p-16"
          style={{
            background:
              'radial-gradient(80% 100% at 0% 0%, color-mix(in oklch, var(--accent-soft) 90%, transparent), transparent), radial-gradient(70% 100% at 100% 100%, color-mix(in oklch, var(--bg-deep) 90%, transparent), transparent), var(--bg-tint)',
          }}
        >
          <span className="eyebrow">Your license is closer than you think</span>
          <h2 className="display-h2 mx-auto mt-5 max-w-3xl">
            Start studying in <span className="display-accent">the next 60 seconds.</span>
          </h2>
          <p className="lead mx-auto mt-4 text-center">
            Free practice test. No credit card. Real questions. You&apos;ll see for yourself.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <SignupTrigger size="lg" variant="primary">
              Claim my free test
              <ArrowRight size={18} />
            </SignupTrigger>
            <Button asChild size="lg" variant="ghost">
              <Link href="#pricing">See pricing</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

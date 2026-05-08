import Link from 'next/link';
import { Button, type ButtonProps } from '@/modules/core/components/ui/button';
import { SignupTrigger } from '@/modules/landing/components/signup-modal/signup-trigger';
import type { CourseCta } from '@/modules/courses/types';

interface CourseCtaButtonProps extends Omit<ButtonProps, 'children' | 'asChild' | 'onClick'> {
  cta: CourseCta;
  /** Optional content appended after the label (e.g. an arrow icon). */
  trailing?: React.ReactNode;
}

/**
 * Renders the right kind of CTA based on `cta.action`. Server-component-safe;
 * `SignupTrigger` is itself a client component but server components can render
 * it as a leaf.
 */
export function CourseCtaButton({ cta, trailing, ...buttonProps }: CourseCtaButtonProps) {
  if (cta.action === 'signup-modal') {
    return (
      <SignupTrigger {...buttonProps}>
        {cta.label}
        {trailing}
      </SignupTrigger>
    );
  }
  return (
    <Button asChild {...buttonProps}>
      <Link href={cta.href ?? '#'}>
        {cta.label}
        {trailing}
      </Link>
    </Button>
  );
}

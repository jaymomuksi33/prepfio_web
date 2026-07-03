'use client';

import { usePathname } from 'next/navigation';
import { Button, type ButtonProps } from '@/modules/core/components/ui/button';
import { appUrls } from '@/modules/core/lib/routes';
import { trackEvent } from '@/modules/core/lib/analytics';

type SignupTriggerProps = Omit<ButtonProps, 'onClick' | 'asChild'> & {
  /**
   * Overrides the auto-detected CTA location in the `cta_click` event. Defaults
   * to the current pathname, which is enough to attribute conversions to a page.
   * Pass an explicit value to distinguish two CTAs on the SAME page — e.g.
   * `'pricing_tier_pro'` vs `'pricing_final_cta'`.
   */
  readonly ctaLocation?: string;
};

/**
 * Signup CTA. Account creation happens on the customers' dashboard
 * ({@link appUrls.register}), so this renders a real link rather than opening
 * an in-app form — every "Get started free" button across the site routes there.
 * It targets `/register` specifically (not the app home) so signup conversion
 * tracking fires.
 *
 * Fires a `cta_click` dataLayer event on click — the marketing→app conversion
 * signal (which page / CTA drives register clicks). Because this button is the
 * single funnel for every signup CTA, instrumenting it here means no call site
 * has to opt in. The push is synchronous and GA4 dispatches via `sendBeacon`,
 * so the event survives the outbound navigation. Now a client island (was a
 * Server Component) to read the pathname and attach the handler; it still
 * renders correctly inside both server and client trees.
 *
 * @example
 * <SignupTrigger>Get started free</SignupTrigger>
 * <SignupTrigger ctaLocation="pricing_tier_pro">Choose Pro</SignupTrigger>
 */
export function SignupTrigger({ children, ctaLocation, ...props }: SignupTriggerProps) {
  const pathname = usePathname();

  const handleClick = () => {
    trackEvent('cta_click', {
      cta_location: ctaLocation ?? pathname,
      cta_text: typeof children === 'string' ? children : 'signup',
      cta_destination: appUrls.register,
    });
  };

  return (
    <Button asChild {...props}>
      <a href={appUrls.register} onClick={handleClick}>
        {children}
      </a>
    </Button>
  );
}

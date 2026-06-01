import { Button, type ButtonProps } from '@/modules/core/components/ui/button';
import { SIGNUP_URL } from '@/modules/core/lib/env';

type SignupTriggerProps = Omit<ButtonProps, 'onClick' | 'asChild'>;

/**
 * Signup CTA. Signup happens on the app subdomain (SIGNUP_URL), so this renders
 * a real link rather than opening an in-app form — every "Get started" button
 * across the site routes there. No client state; works in server + client trees.
 */
export function SignupTrigger({ children, ...props }: SignupTriggerProps) {
  return (
    <Button asChild {...props}>
      <a href={SIGNUP_URL}>{children}</a>
    </Button>
  );
}

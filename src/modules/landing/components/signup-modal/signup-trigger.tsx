import { Button, type ButtonProps } from '@/modules/core/components/ui/button';
import { appUrls } from '@/modules/core/lib/routes';

type SignupTriggerProps = Omit<ButtonProps, 'onClick' | 'asChild'>;

/**
 * Signup CTA. Account creation happens on the customers' dashboard
 * ({@link appUrls.register}), so this renders a real link rather than opening
 * an in-app form — every "Get started free" button across the site routes there.
 * It targets `/register` specifically (not the app home) so signup conversion
 * tracking fires. No client state; works in server + client trees.
 */
export function SignupTrigger({ children, ...props }: SignupTriggerProps) {
  return (
    <Button asChild {...props}>
      <a href={appUrls.register}>{children}</a>
    </Button>
  );
}

import { useRender } from '@base-ui/react/use-render';
import { cva, type VariantProps } from 'class-variance-authority';
import * as React from 'react';
import { cn } from '@/modules/core/lib/cn';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 cursor-pointer select-none',
  {
    variants: {
      variant: {
        // PRIMARY — the brand CTA. Cyan at rest in both themes. Hover
        // brightens slightly so the affordance reads without a hue shift.
        primary:
          'bg-primary text-primary-foreground hover:brightness-110 shadow-sm hover:shadow-md active:translate-y-px',
        // ACCENT — alias of primary, kept for any callsite that semantically
        // wants the "highlight" reading rather than "primary action".
        accent:
          'bg-accent text-accent-foreground hover:brightness-110 shadow-sm hover:shadow-md active:translate-y-px',
        // SECONDARY — the previous "primary" treatment (inverted foreground/
        // background pair). Use this for muted dark CTAs that should NOT
        // compete with the brand cyan.
        secondary:
          'bg-foreground text-background hover:opacity-90 shadow-sm hover:shadow-md active:translate-y-px',
        ghost:
          'border border-border bg-transparent text-foreground hover:bg-secondary hover:border-foreground/30',
        link: 'text-foreground underline-offset-4 hover:underline px-0 rounded-none',
      },
      size: {
        sm: 'h-9 px-4 text-sm',
        md: 'h-11 px-5 text-sm',
        lg: 'h-14 px-7 text-base',
        icon: 'h-10 w-10 p-0',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  /**
   * Render Button's styles onto its single child element instead of a native
   * <button>. Backed by Base UI's useRender — composes props, merges refs,
   * preserves the child's own children.
   */
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, children, ...props }, ref) => {
    const render =
      asChild && React.isValidElement(children) ? (children as React.ReactElement) : undefined;

    return useRender({
      ref,
      render,
      defaultTagName: 'button',
      props: {
        className: cn(buttonVariants({ variant, size, className })),
        ...props,
        ...(render ? {} : { children }),
      },
    });
  },
);
Button.displayName = 'Button';

export { buttonVariants };

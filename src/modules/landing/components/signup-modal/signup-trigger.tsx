'use client';

import * as React from 'react';
import { Button, type ButtonProps } from '@/modules/core/components/ui/button';
import { useSignupModal } from './signup-modal-context';

type SignupTriggerProps = Omit<ButtonProps, 'onClick' | 'asChild'>;

export const SignupTrigger = React.forwardRef<HTMLButtonElement, SignupTriggerProps>(
  ({ children, ...props }, ref) => {
    const { openModal } = useSignupModal();
    return (
      <Button ref={ref} onClick={openModal} {...props}>
        {children}
      </Button>
    );
  },
);
SignupTrigger.displayName = 'SignupTrigger';

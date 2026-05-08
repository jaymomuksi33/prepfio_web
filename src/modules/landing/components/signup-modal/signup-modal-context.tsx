'use client';

import * as React from 'react';

interface SignupModalContextValue {
  open: boolean;
  openModal: () => void;
  closeModal: () => void;
  setOpen: (open: boolean) => void;
}

const SignupModalContext = React.createContext<SignupModalContextValue | null>(null);

export function SignupModalProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = React.useState(false);
  const openModal = React.useCallback(() => setOpen(true), []);
  const closeModal = React.useCallback(() => setOpen(false), []);

  const value = React.useMemo(
    () => ({ open, openModal, closeModal, setOpen }),
    [open, openModal, closeModal],
  );

  return <SignupModalContext.Provider value={value}>{children}</SignupModalContext.Provider>;
}

export function useSignupModal(): SignupModalContextValue {
  const ctx = React.useContext(SignupModalContext);
  if (!ctx) {
    throw new Error('useSignupModal must be used within a SignupModalProvider');
  }
  return ctx;
}

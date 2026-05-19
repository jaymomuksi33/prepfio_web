'use client';

import { Accordion as BaseAccordion } from '@base-ui/react/accordion';
import { Plus } from 'lucide-react';
import * as React from 'react';
import { cn } from '@/modules/core/lib/cn';

export const Accordion = BaseAccordion.Root;

export const AccordionItem = React.forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithoutRef<typeof BaseAccordion.Item>
>(({ className, ...props }, ref) => (
  <BaseAccordion.Item
    ref={ref}
    className={cn('border-b border-border last:border-b-0', className)}
    {...props}
  />
));
AccordionItem.displayName = 'AccordionItem';

export const AccordionTrigger = React.forwardRef<
  HTMLButtonElement,
  React.ComponentPropsWithoutRef<typeof BaseAccordion.Trigger>
>(({ className, children, ...props }, ref) => (
  <BaseAccordion.Header className="flex">
    <BaseAccordion.Trigger
      ref={ref}
      className={cn(
        'flex w-full items-center justify-between gap-6 py-5 text-left font-display text-xl font-normal tracking-tight transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-md [&[data-panel-open]>svg]:rotate-45',
        className,
      )}
      {...props}
    >
      {children}
      <Plus
        size={20}
        className="shrink-0 text-muted-foreground transition-transform duration-300"
      />
    </BaseAccordion.Trigger>
  </BaseAccordion.Header>
));
AccordionTrigger.displayName = 'AccordionTrigger';

export const AccordionContent = React.forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithoutRef<typeof BaseAccordion.Panel>
>(({ className, children, ...props }, ref) => (
  <BaseAccordion.Panel
    ref={ref}
    className="overflow-hidden text-base text-ink-soft leading-relaxed data-[ending-style]:animate-accordion-up data-[starting-style]:animate-accordion-down"
    {...props}
  >
    <div className={cn('pb-6 pr-8', className)}>{children}</div>
  </BaseAccordion.Panel>
));
AccordionContent.displayName = 'AccordionContent';

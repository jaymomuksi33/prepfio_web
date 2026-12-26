'use client';

import { useId, type ReactNode } from 'react';
import { useTabs } from './use-tabs';

export interface Tab {
  readonly key: string;
  readonly label: ReactNode;
  readonly tone?: 'blue' | 'lavender';
  readonly panel: ReactNode;
}

/** Tabs above their panels. Every panel is in the page, so all of it can be read and indexed. */
export function Tabs({ tabs, label, listClassName, panelClassName }: { tabs: readonly Tab[]; label: string; listClassName: string; panelClassName?: string }) {
  const id = useId();
  const { selected, tabProps } = useTabs(tabs.map((tab) => tab.key));

  return (
    <div>
      <div className={listClassName} role="tablist" aria-label={label}>
        {tabs.map((tab) => (
          <button key={tab.key} id={`${id}tab-${tab.key}`} aria-controls={`${id}${tab.key}`} data-tone={tab.tone} {...tabProps(tab.key)}>
            {tab.label}
          </button>
        ))}
      </div>
      {tabs.map((tab) => (
        <div key={tab.key} className={panelClassName} role="tabpanel" id={`${id}${tab.key}`} aria-labelledby={`${id}tab-${tab.key}`} hidden={tab.key !== selected}>
          {tab.panel}
        </div>
      ))}
    </div>
  );
}

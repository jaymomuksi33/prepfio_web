'use client';

import { useState, type KeyboardEvent } from 'react';

/** Selection and arrow-key movement of a tab list, as the design's script does it. */
export function useTabs(keys: readonly string[], initial?: string) {
  const [selected, setSelected] = useState(initial ?? keys[0] ?? '');

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const at = keys.indexOf(selected);
    const next =
      event.key === 'ArrowRight' ? (at + 1) % keys.length
      : event.key === 'ArrowLeft' ? (at + keys.length - 1) % keys.length
      : event.key === 'Home' ? 0
      : event.key === 'End' ? keys.length - 1
      : null;
    const key = next === null ? undefined : keys[next];
    if (key === undefined) {
      return;
    }
    event.preventDefault();
    setSelected(key);
    const tabs = event.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>('[role=tab]');
    tabs?.[keys.indexOf(key)]?.focus();
  };

  return {
    selected,
    select: setSelected,
    tabProps: (key: string) => ({
      type: 'button' as const,
      role: 'tab',
      'aria-selected': key === selected,
      tabIndex: key === selected ? 0 : -1,
      onClick: () => setSelected(key),
      onKeyDown,
    }),
  };
}

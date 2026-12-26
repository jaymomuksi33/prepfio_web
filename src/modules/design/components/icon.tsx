import type { ReactNode } from 'react';

/** The line icons of the design. */
const PATHS = {
  users: (<><circle cx="9" cy="7" r="3" /><circle cx="17" cy="8" r="2.5" /><path d="M2 20v-3a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v3zM17 13h2a4 4 0 0 1 4 4v3h-5" /></>),
  star: <path d="m12 2 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z" />,
  layers: <path d="m12 2 10 5-10 5L2 7zM2 12l10 5 10-5M2 17l10 5 10-5" />,
  cap: <path d="m2 8 10-5 10 5-10 5zM6 10v7l6 4 6-4v-7M22 8v9" />,
  book: <path d="M12 5v16M2 4c4-1 7 0 10 2 3-2 6-3 10-2v15c-4-1-7 0-10 2-3-2-6-3-10-2z" />,
  target: (<><circle cx="11" cy="13" r="9" /><circle cx="11" cy="13" r="5" /><path d="m11 13 10-10M17 3h4v4" /></>),
  chart: <path d="M3 21h19M5 17v-5h4v5zM11 17V8h4v9zM17 17V3h4v14z" />,
  calendar: (<><rect x="3" y="5" width="18" height="17" rx="2" /><path d="M7 2v6M17 2v6M3 11h18M7 15h2M12 15h2M17 15h1M7 18h2M12 18h2" /></>),
} satisfies Record<string, ReactNode>;

export type IconName = keyof typeof PATHS;

export function Icon({ name, className = 'icon' }: { name: IconName; className?: string }) {
  return (
    <span className={className} aria-hidden="true">
      <svg viewBox="0 0 24 24" width="100%" height="100%">
        {PATHS[name]}
      </svg>
    </span>
  );
}

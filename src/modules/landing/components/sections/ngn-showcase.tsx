'use client';

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/modules/core/components/ui/tabs';
import { cn } from '@/modules/core/lib/cn';

const NGN_ITEMS = [
  {
    id: 'bowtie',
    name: 'Bowtie',
    desc: 'Pick the condition, then the two actions and two parameters to monitor.',
  },
  {
    id: 'matrix',
    name: 'Matrix',
    desc: 'For each finding, mark whether it is expected, unexpected, or unrelated.',
  },
  {
    id: 'trend',
    name: 'Trend',
    desc: 'Review multiple data points over time. Identify what is changing and why.',
  },
  {
    id: 'dropdown',
    name: 'Drop-down',
    desc: 'Complete the clinical sentence by selecting the correct options from drop-downs.',
  },
] as const;

export function NgnShowcase() {
  return (
    <section id="ngn" className="section section-tint">
      <div className="container space-y-10">
        <header className="space-y-3 text-center">
          <span className="eyebrow">Format depth · NCLEX-NGN demo</span>
          <h2 className="display-h2 mx-auto max-w-3xl">
            Every new question format. <span className="display-accent">Fully interactive.</span>
          </h2>
          <p className="lead mx-auto text-center">
            The NCLEX added six new item types in 2023. We built realistic practice for all of
            them — not screenshots, not text descriptions. Try them now. The same depth ships for
            TEAS, HESI, NP boards, and CCRN.
          </p>
        </header>

        <Tabs defaultValue="bowtie" className="space-y-6">
          <div className="flex justify-center">
            <TabsList>
              {NGN_ITEMS.map((it) => (
                <TabsTrigger key={it.id} value={it.id}>
                  {it.name}
                </TabsTrigger>
              ))}
            </TabsList>
          </div>

          {NGN_ITEMS.map((it) => (
            <TabsContent key={it.id} value={it.id}>
              <div className="rounded-3xl border border-border bg-card shadow-lg">
                <div className="border-b border-border px-6 py-3 text-sm text-ink-soft">
                  {it.desc}
                </div>
                <div className="p-6 md:p-8">
                  {it.id === 'bowtie' ? <BowtieDemo /> : null}
                  {it.id === 'matrix' ? <MatrixDemo /> : null}
                  {it.id === 'trend' ? <TrendDemo /> : null}
                  {it.id === 'dropdown' ? <DropdownDemo /> : null}
                </div>
              </div>
            </TabsContent>
          ))}
        </Tabs>

        {/* Cross-exam format-coverage strip — signals breadth without bloating
            the demo above. Each chip is a real link to the exam's hub. */}
        <ul className="flex flex-wrap items-center justify-center gap-2 pt-2 text-center">
          <li className="font-mono text-[0.7rem] uppercase tracking-widest text-muted-foreground">
            Same depth for →
          </li>
          {[
            { label: 'TEAS 7', href: '/pre-nursing/teas-7' },
            { label: 'HESI A2', href: '/pre-nursing/hesi-a2' },
            { label: 'NP boards', href: '/nurse-practitioner' },
            { label: 'CCRN', href: '/ccrn' },
          ].map((x) => (
            <li key={x.href}>
              <a
                href={x.href}
                className="inline-flex items-center rounded-full border border-border bg-card px-3 py-1.5 font-mono text-[0.7rem] uppercase tracking-widest text-foreground transition-colors hover:border-accent/50 hover:text-accent"
              >
                {x.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Chip({ children, correct }: { children: React.ReactNode; correct?: boolean }) {
  return (
    <span
      className={cn(
        'block rounded-xl border px-3 py-2 text-sm transition-colors',
        correct
          ? 'border-success/40 bg-success/10 text-success'
          : 'border-border bg-card text-foreground',
      )}
    >
      {children}
    </span>
  );
}

function BowtieDemo() {
  return (
    <div className="grid items-center gap-6 md:grid-cols-3">
      <div className="space-y-2">
        <p className="font-mono text-[0.75rem] uppercase tracking-widest text-muted-foreground">
          Actions
        </p>
        <Chip correct>Administer O₂ via nasal cannula</Chip>
        <Chip correct>Elevate head of bed to 45°</Chip>
        <Chip>Give PO fluids 250 mL</Chip>
      </div>
      <div className="space-y-3 text-center">
        <p className="font-mono text-[0.75rem] uppercase tracking-widest text-muted-foreground">
          Condition
        </p>
        <div className="rounded-2xl border-2 border-accent bg-accent-soft px-4 py-3 font-display text-lg leading-tight tracking-tight">
          Acute heart failure exacerbation
        </div>
        <svg viewBox="0 0 200 100" className="h-12 w-full text-border" aria-hidden>
          <line x1="0" y1="20" x2="100" y2="50" stroke="currentColor" strokeWidth="1.5" />
          <line x1="0" y1="80" x2="100" y2="50" stroke="currentColor" strokeWidth="1.5" />
          <line x1="100" y1="50" x2="200" y2="20" stroke="currentColor" strokeWidth="1.5" />
          <line x1="100" y1="50" x2="200" y2="80" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      </div>
      <div className="space-y-2">
        <p className="font-mono text-[0.75rem] uppercase tracking-widest text-muted-foreground">
          Monitor
        </p>
        <Chip correct>SpO₂</Chip>
        <Chip correct>Respiratory rate</Chip>
        <Chip>Urine color</Chip>
      </div>
    </div>
  );
}

function MatrixDemo() {
  const rows: ReadonlyArray<readonly [string, 0 | 1 | 2]> = [
    ['Pain 3/10 at incision site', 0],
    ['Urine output 15 mL/hr', 1],
    ['HR 88, BP 118/76', 0],
    ['Absent bowel sounds × 48 hr', 1],
    ['Reports itching at IV site', 2],
  ];
  return (
    <div className="overflow-x-auto scroll-fade-x md:[mask-image:none]">
      <table className="w-full min-w-[560px] text-sm">
        <thead>
          <tr className="text-left font-mono text-[0.75rem] uppercase tracking-widest text-muted-foreground">
            <th className="px-3 py-2">Finding</th>
            <th className="px-3 py-2 text-center">Expected</th>
            <th className="px-3 py-2 text-center">Unexpected</th>
            <th className="px-3 py-2 text-center">Unrelated</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([label, on], i) => (
            <tr key={label} className={i % 2 ? 'bg-secondary/30' : ''}>
              <td className="px-3 py-2.5">{label}</td>
              {[0, 1, 2].map((col) => (
                <td key={col} className="px-3 py-2.5 text-center">
                  <span
                    className={cn(
                      'mx-auto block h-3 w-3 rounded-full border',
                      on === col
                        ? 'border-accent bg-accent'
                        : 'border-border bg-transparent',
                    )}
                  />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function TrendDemo() {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-3 gap-3">
        {[
          ['BP', '↓ declining'],
          ['HR', '↑ rising'],
          ['Temp', '↑ rising'],
        ].map(([k, v]) => (
          <div key={k} className="rounded-xl border border-border bg-secondary/30 px-3 py-2">
            <div className="font-display text-lg tracking-tight">{k}</div>
            <div className="font-mono text-[0.75rem] uppercase tracking-widest text-muted-foreground">
              {v}
            </div>
          </div>
        ))}
      </div>
      <svg viewBox="0 0 300 120" className="h-32 w-full" aria-hidden>
        <polyline
          fill="none"
          stroke="oklch(0.585 0.205 28)"
          strokeWidth="2"
          points="0,40 60,45 120,60 180,75 240,85 300,95"
        />
        <polyline
          fill="none"
          stroke="oklch(0.55 0.115 200)"
          strokeWidth="2"
          points="0,70 60,68 120,62 180,55 240,45 300,35"
        />
        <polyline
          fill="none"
          stroke="oklch(0.78 0.14 75)"
          strokeWidth="2"
          points="0,80 60,78 120,72 180,60 240,50 300,42"
        />
      </svg>
      <p className="text-sm">Which complication is developing?</p>
      <div className="grid gap-2 sm:grid-cols-3">
        <Chip correct>Early septic shock</Chip>
        <Chip>Hypovolemic shock</Chip>
        <Chip>Cardiogenic shock</Chip>
      </div>
    </div>
  );
}

/** Inline "selected dropdown answer" pill used by the DropdownDemo prose. */
function Sel({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-md bg-accent-soft px-2 py-0.5 font-medium text-accent-soft-foreground underline decoration-accent decoration-2 underline-offset-4">
      {children}
    </span>
  );
}

function DropdownDemo() {
  return (
    <div className="space-y-5">
      <p className="text-base leading-relaxed">
        The nurse recognizes the client is at risk for <Sel>hypokalemia</Sel> because of the{' '}
        <Sel>loop diuretic therapy</Sel>. The nurse should monitor for{' '}
        <Sel>muscle weakness</Sel> and <Sel>cardiac dysrhythmias</Sel>.
      </p>
      <div className="rounded-xl border border-border bg-secondary/30 p-4">
        <p className="mb-2 font-mono text-[0.75rem] uppercase tracking-widest text-muted-foreground">
          Select from:
        </p>
        <div className="flex flex-wrap gap-2 text-sm">
          {[
            'hypokalemia ✓',
            'hyponatremia',
            'hypercalcemia',
            'loop diuretic ✓',
            'beta-blocker',
            'ACE inhibitor',
          ].map((s) => (
            <span
              key={s}
              className="rounded-full border border-border bg-card px-2.5 py-1 text-xs"
            >
              {s}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

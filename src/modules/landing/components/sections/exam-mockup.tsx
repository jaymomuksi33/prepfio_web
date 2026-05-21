import { Check } from 'lucide-react';
import { cn } from '@/modules/core/lib/cn';
import type { ExamMockupVariant } from '@/modules/exams/types';

function Chrome({ url }: { url: string }) {
  return (
    <div className="flex items-center gap-2 border-b border-border/60 px-4 py-2">
      <span className="h-2.5 w-2.5 rounded-full bg-destructive/40" />
      <span className="h-2.5 w-2.5 rounded-full bg-warning/40" />
      <span className="h-2.5 w-2.5 rounded-full bg-success/40" />
      <span className="ml-3 truncate font-mono text-[0.75rem] uppercase tracking-widest text-muted-foreground">
        {url}
      </span>
    </div>
  );
}

const wrapper = 'overflow-hidden rounded-2xl border border-border bg-card shadow-md';

export function ExamMockup({ variant }: { variant: ExamMockupVariant }) {
  if (variant === 'nclex') return <NclexMock />;
  if (variant === 'teas') return <TeasMock />;
  if (variant === 'hesi') return <HesiMock />;
  if (variant === 'banks') return <BanksMock />;
  if (variant === 'exit') return <ExitMock />;
  if (variant === 'fnp') return <FnpMock />;
  if (variant === 'ccrn') return <CcrnMock />;
  return null;
}

function NclexMock() {
  return (
    <div className={wrapper}>
      <Chrome url="NCLEX · Question 28 / 85" />
      <div className="space-y-3 p-5">
        <span className="inline-block rounded-full bg-accent-soft px-2.5 py-1 font-mono text-[0.75rem] uppercase tracking-widest text-accent-soft-foreground">
          Pharmacology · Select all
        </span>
        <p className="text-sm leading-snug">
          Which findings indicate <strong>digoxin toxicity</strong> in a client with heart failure?
        </p>
        <ul className="space-y-1.5 text-xs">
          {[
            ['Nausea and vomiting', true],
            ['Yellow-green vision changes', true],
            ['Heart rate 82 bpm', false],
            ['Serum K+ 3.1 mEq/L', true],
          ].map(([text, correct]) => (
            <li
              key={String(text)}
              className={cn(
                'flex items-center gap-2 rounded-md border px-2.5 py-1.5',
                correct
                  ? 'border-success/40 bg-success/10 text-success'
                  : 'border-border',
              )}
            >
              {correct ? (
                <Check size={12} strokeWidth={2.5} />
              ) : (
                <span className="h-3 w-3 rounded-sm border border-border" />
              )}
              {text}
            </li>
          ))}
        </ul>
        <div className="flex items-center justify-between border-t border-border pt-3">
          <span className="font-mono text-xs text-muted-foreground">02:14</span>
          <span className="rounded-full bg-foreground px-3 py-1 text-xs font-medium text-background">
            Submit
          </span>
        </div>
      </div>
    </div>
  );
}

function TeasMock() {
  return (
    <div className={wrapper}>
      <Chrome url="TEAS 7 · Science · Q 14" />
      <div className="space-y-3 p-5">
        <span className="inline-block rounded-full bg-accent-soft px-2.5 py-1 font-mono text-[0.75rem] uppercase tracking-widest text-accent-soft-foreground">
          Anatomy & Physiology
        </span>
        <p className="text-sm leading-snug">
          Identify the chamber of the heart that pumps oxygenated blood to the body.
        </p>
        <svg viewBox="0 0 200 120" className="h-auto w-full text-foreground/60">
          <path
            d="M100 20 C 60 20, 40 60, 60 90 L 100 110 L 140 90 C 160 60, 140 20, 100 20 Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          />
          <circle cx="80" cy="55" r="4" fill="currentColor" />
          <circle cx="120" cy="55" r="4" fill="currentColor" />
          <circle
            cx="80"
            cy="85"
            r="10"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeDasharray="3 3"
          />
          <circle cx="120" cy="85" r="10" fill="currentColor" opacity="0.9" />
          <text x="142" y="90" fontSize="10" fill="currentColor" className="font-mono">
            LV
          </text>
        </svg>
        <ul className="grid grid-cols-2 gap-1.5 text-xs">
          <li className="rounded-md border border-border px-2.5 py-1.5">Right atrium</li>
          <li className="rounded-md border border-success/40 bg-success/10 px-2.5 py-1.5 text-success">
            Left ventricle
          </li>
          <li className="rounded-md border border-border px-2.5 py-1.5">Right ventricle</li>
          <li className="rounded-md border border-border px-2.5 py-1.5">Left atrium</li>
        </ul>
      </div>
    </div>
  );
}

function HesiMock() {
  return (
    <div className={wrapper}>
      <Chrome url="HESI A2 · Math · Q 8" />
      <div className="space-y-3 p-5">
        <span className="inline-block rounded-full bg-accent-soft px-2.5 py-1 font-mono text-[0.75rem] uppercase tracking-widest text-accent-soft-foreground">
          Dosage calculation
        </span>
        <div className="space-y-1 font-mono text-xs leading-relaxed text-ink-soft">
          <p>
            Order: <strong className="text-foreground">500 mg</strong> IV q8h.
          </p>
          <p>Supply: 1 g in 250 mL D5W.</p>
          <p>Infuse over 30 min.</p>
          <p className="text-accent">mL/hr?</p>
        </div>
        <div className="space-y-1.5 rounded-xl bg-secondary/40 p-3">
          {[
            ['Dose (mg)', '500'],
            ['Volume (mL)', '125'],
            ['Rate', '250 mL/hr'],
          ].map(([k, v], i) => (
            <div
              key={k}
              className={cn(
                'flex items-center justify-between text-xs',
                i === 2 && 'border-t border-border pt-1.5 font-medium text-success',
              )}
            >
              <span className="text-muted-foreground">{k}</span>
              <span className="font-mono">{v}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function BanksMock() {
  const items = [
    { n: '982', l: 'Med-Surg' },
    { n: '714', l: 'Pediatrics' },
    { n: '560', l: 'OB/GYN' },
    { n: '1,204', l: 'Pharm' },
    { n: '488', l: 'Mental Health' },
    { n: '890', l: 'Leadership' },
  ];
  return (
    <div className={wrapper}>
      <Chrome url="Test Banks · Library" />
      <div className="space-y-3 p-5">
        <span className="inline-block rounded-full bg-accent-soft px-2.5 py-1 font-mono text-[0.75rem] uppercase tracking-widest text-accent-soft-foreground">
          10,248 questions across 42 subjects
        </span>
        <ul className="grid grid-cols-3 gap-2 text-center">
          {items.map((it) => (
            <li key={it.l} className="rounded-xl border border-border bg-secondary/30 p-2.5">
              <div className="font-display text-lg leading-none tracking-tight">{it.n}</div>
              <div className="font-mono text-[0.75rem] uppercase tracking-widest text-muted-foreground">
                {it.l}
              </div>
            </li>
          ))}
        </ul>
        <div className="space-y-1">
          <div className="h-1.5 overflow-hidden rounded-full bg-secondary">
            <div className="h-full w-[64%] bg-accent" />
          </div>
          <div className="flex items-center justify-between font-mono text-[0.75rem] uppercase tracking-widest text-muted-foreground">
            <span>64% complete</span>
            <span>6,558 / 10,248</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function ExitMock() {
  const cats = [
    { label: 'Safe care', value: 96 },
    { label: 'Health promo', value: 91 },
    { label: 'Psychosocial', value: 88 },
    { label: 'Physiological', value: 95 },
  ];
  return (
    <div className={wrapper}>
      <Chrome url="Exit Exam · Report" />
      <div className="space-y-4 p-5">
        <span className="inline-block rounded-full bg-accent-soft px-2.5 py-1 font-mono text-[0.75rem] uppercase tracking-widest text-accent-soft-foreground">
          ATI Comprehensive Predictor · 94.2%
        </span>
        <div className="flex items-end gap-3">
          <div className="font-display text-6xl leading-none tracking-tight text-accent">
            94<span className="text-3xl">.2%</span>
          </div>
          <div className="rounded-full border border-success/40 bg-success/10 px-2.5 py-1 font-mono text-[0.75rem] uppercase tracking-widest text-success">
            Pass predicted
          </div>
        </div>
        <ul className="space-y-2">
          {cats.map((c) => (
            <li key={c.label} className="flex items-center gap-3 text-xs">
              <span className="w-24 shrink-0 text-muted-foreground">{c.label}</span>
              <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-secondary">
                <span
                  className="block h-full bg-accent"
                  style={{ width: `${c.value}%` }}
                />
              </span>
              <span className="w-9 text-right font-mono">{c.value}%</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function CcrnMock() {
  const systems = [
    { label: 'Cardiovascular', value: 92 },
    { label: 'Pulmonary', value: 88 },
    { label: 'Multisystem', value: 95 },
    { label: 'Neurology', value: 84 },
  ];
  return (
    <div className={wrapper}>
      <Chrome url="CCRN · Practice exam · Adult" />
      <div className="space-y-4 p-5">
        <span className="inline-block rounded-full bg-accent-soft px-2.5 py-1 font-mono text-[0.75rem] uppercase tracking-widest text-accent-soft-foreground">
          AACN body-system focus
        </span>
        <ul className="space-y-2">
          {systems.map((s) => (
            <li key={s.label} className="flex items-center gap-3 text-xs">
              <span className="w-28 shrink-0 text-muted-foreground">{s.label}</span>
              <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-secondary">
                <span
                  className="block h-full bg-accent"
                  style={{ width: `${s.value}%` }}
                />
              </span>
              <span className="w-9 text-right font-mono">{s.value}%</span>
            </li>
          ))}
        </ul>
        <div className="flex items-center justify-between border-t border-border pt-3 text-xs">
          <span className="text-muted-foreground">CE credits this attempt</span>
          <span className="font-mono font-medium text-success">+ 0.5 / 13.75</span>
        </div>
      </div>
    </div>
  );
}

function FnpMock() {
  return (
    <div className={wrapper}>
      <Chrome url="FNP · Clinical case" />
      <div className="space-y-3 p-5">
        <span className="inline-block rounded-full bg-accent-soft px-2.5 py-1 font-mono text-[0.75rem] uppercase tracking-widest text-accent-soft-foreground">
          Case 14 · 52 y/o female · primary care
        </span>
        <ul className="space-y-1 rounded-xl bg-secondary/40 p-3 text-xs">
          <li>
            <strong className="text-foreground">CC:</strong> Fatigue, cold intolerance × 3 mo
          </li>
          <li>
            <strong className="text-foreground">Vitals:</strong> BP 138/84 · HR 58 · BMI 31
          </li>
          <li>
            <strong className="text-foreground">Labs:</strong> TSH 8.4 ↑ · Free T4 0.6 ↓
          </li>
        </ul>
        <p className="text-sm leading-snug">
          Which is the most appropriate <strong>initial</strong> management?
        </p>
        <ul className="space-y-1.5 text-xs">
          <li className="rounded-md border border-success/40 bg-success/10 px-2.5 py-1.5 text-success">
            Start levothyroxine 25 mcg daily, re-check in 6–8 wks
          </li>
          <li className="rounded-md border border-border px-2.5 py-1.5">
            Refer to endocrine immediately
          </li>
          <li className="rounded-md border border-border px-2.5 py-1.5">
            Order thyroid ultrasound + repeat labs
          </li>
        </ul>
      </div>
    </div>
  );
}

import { ArrowRight, BookOpen, GraduationCap, Sparkles, Stethoscope } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { SignupTrigger } from '@/modules/landing/components/signup-modal/signup-trigger';
import { Button } from '@/modules/core/components/ui/button';
import type {
  CourseCurriculumGroupId,
  CourseCurriculumSection,
} from '@/modules/courses/types';

const GROUP_ICON: Record<CourseCurriculumGroupId, LucideIcon> = {
  prerequisites: BookOpen,
  introductory: Sparkles,
  core: Stethoscope,
  transition: GraduationCap,
};

interface CourseCurriculumNavigatorProps {
  sections: readonly CourseCurriculumSection[];
}

export function CourseCurriculumNavigator({ sections }: CourseCurriculumNavigatorProps) {
  if (sections.length === 0) return null;
  return (
    <section id="curriculum" className="section">
      <div className="container space-y-12">
        <header className="space-y-3 text-center">
          <span className="eyebrow">Curriculum</span>
          <h2 className="display-h2 mx-auto max-w-3xl">
            Your <span className="display-accent">complete</span> nursing-school companion.
          </h2>
          <p className="lead mx-auto text-center">
            Subject by subject, from prerequisites to transition-to-practice. Buy what you need.
            Bundle and save.
          </p>
        </header>

        <div className="space-y-12">
          {sections.map((sec) => {
            const Icon = GROUP_ICON[sec.group];
            return (
              <div key={sec.group} className="space-y-5">
                <div className="flex flex-col gap-3 border-b border-border pb-3 sm:flex-row sm:items-end sm:justify-between">
                  <div className="flex items-center gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-2xl bg-accent-soft text-accent-soft-foreground">
                      <Icon size={18} aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-display text-2xl tracking-tight">{sec.title}</h3>
                      <p className="text-base text-muted-foreground md:text-md">{sec.description}</p>
                    </div>
                  </div>
                  {sec.bundlePrice ? (
                    <div className="rounded-2xl border border-success/30 bg-success/10 px-4 py-2.5 text-sm">
                      <span className="font-mono text-[0.75rem] uppercase tracking-widest text-success">
                        Bundle save ${sec.bundleSavings}
                      </span>
                      <span className="ml-2 font-display text-lg tracking-tight">
                        ${sec.bundlePrice}
                      </span>
                    </div>
                  ) : null}
                </div>

                {/*
                  Mobile-first: each module renders as a single dense
                  horizontal row (name+proof | price | CTA) so 20 modules
                  don't blow the page out to ~2400px on a 390px screen.
                  At sm+ we revert to the 2/3-col grid of vertical cards
                  the section was originally designed around.
                */}
                <ul className="grid gap-2 sm:grid-cols-2 sm:gap-3 lg:grid-cols-3">
                  {sec.modules.map((m) => (
                    <li
                      key={m.id}
                      className="group flex items-center gap-3 rounded-2xl border border-border bg-card p-3 transition-all hover:border-accent/40 hover:shadow-md sm:flex-col sm:items-stretch sm:gap-3 sm:p-5 sm:hover:-translate-y-0.5"
                    >
                      <div className="min-w-0 flex-1 space-y-0.5 sm:flex-none sm:space-y-1">
                        <h4 className="truncate font-display text-base tracking-tight sm:whitespace-normal">
                          {m.name}
                        </h4>
                        {m.outcomeProof ? (
                          <p className="truncate font-mono text-[0.68rem] uppercase tracking-widest text-success sm:whitespace-normal sm:text-[0.75rem]">
                            {m.outcomeProof}
                          </p>
                        ) : null}
                      </div>
                      <div className="flex shrink-0 items-center gap-3 sm:mt-auto sm:w-full sm:justify-between">
                        <span className="font-display text-lg leading-none tracking-tight sm:text-xl">
                          ${m.price}
                        </span>
                        <SignupTrigger size="md" variant="ghost">
                          Start
                          <ArrowRight size={14} aria-hidden="true" />
                        </SignupTrigger>
                      </div>
                    </li>
                  ))}
                </ul>

                {sec.bundlePrice ? (
                  <div className="flex justify-end">
                    <Button variant="primary" asChild size="md">
                      <a href="#pricing">
                        Get the {sec.title} bundle
                        <ArrowRight size={16} aria-hidden="true" />
                      </a>
                    </Button>
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

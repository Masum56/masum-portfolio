import * as React from "react";
import { Blocks, BookOpen, Cpu } from "lucide-react";
import { learningJourneyContent } from "@/data/portfolio";
import { SectionHeader } from "@/components/section-header";
import { StaggerGrid, StaggerItem } from "@/components/motion-primitives";

const PILLAR_ICONS = [Blocks, Cpu, BookOpen];

export function LearningJourneySection() {
  return (
    <section id="learning" className="border-b border-border-subtle py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="06"
          eyebrow={learningJourneyContent.eyebrow}
          title={learningJourneyContent.heading}
          description={learningJourneyContent.description}
        />

        <StaggerGrid className="grid gap-6 lg:grid-cols-3">
          {learningJourneyContent.pillars.map((pillar, idx) => {
            const Icon = PILLAR_ICONS[idx] ?? BookOpen;
            return (
              <StaggerItem key={pillar.title}>
                <article className="flex h-full flex-col justify-between rounded-xl border border-border-subtle bg-card p-6 transition-colors hover:border-accent-secondary/50 sm:p-7">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border-subtle bg-bg-secondary text-accent-secondary">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="rounded-md border border-border-subtle bg-bg-secondary px-2.5 py-1 text-[11px] font-semibold tracking-wider text-text-secondary uppercase">
                        {pillar.tag}
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-lg font-bold text-text-primary">
                      {pillar.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-text-secondary">
                      {pillar.summary}
                    </p>
                  </div>

                  <p className="mt-6 border-t border-border-subtle pt-4 text-xs text-text-secondary/85">
                    {pillar.note}
                  </p>
                </article>
              </StaggerItem>
            );
          })}
        </StaggerGrid>
      </div>
    </section>
  );
}

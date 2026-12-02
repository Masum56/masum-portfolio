"use client";

import * as React from "react";
import { Award, Calendar, CheckCircle2, GraduationCap, MapPin } from "lucide-react";
import { motion } from "framer-motion";
import { educationContent } from "@/data/portfolio";
import { SectionHeader } from "@/components/section-header";
import { Reveal, StaggerGrid, StaggerItem, EDITORIAL_EASE } from "@/components/motion-primitives";

export function EducationSection() {
  return (
    <section
      id="education"
      className="border-b border-border-subtle bg-bg-secondary py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="05"
          eyebrow="Education & Strengths"
          title={educationContent.heading}
          description={educationContent.subheading}
        />

        {/* Animated Education Timeline */}
        <div className="relative pl-6 sm:pl-10">
          {/* Vertical timeline line */}
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: EDITORIAL_EASE }}
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-2 w-[2px] origin-top bg-border-strong sm:left-3.5"
          />

          <div className="space-y-8">
            {educationContent.timeline.map((item, idx) => (
              <Reveal key={item.index} delay={idx * 0.1}>
                <article className="relative rounded-xl border border-border-subtle bg-card p-6 transition-colors hover:border-accent/50 sm:p-8">
                  {/* Timeline node */}
                  <span
                    aria-hidden="true"
                    className="absolute top-7 -left-[1.45rem] flex h-4 w-4 items-center justify-center rounded-full border-2 border-accent bg-bg sm:-left-[2.2rem]"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  </span>

                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-accent uppercase">
                        <GraduationCap className="h-4 w-4" aria-hidden="true" />
                        EDUCATION {item.index}
                      </div>
                      <h3 className="mt-2 font-display text-xl font-bold text-text-primary sm:text-2xl">
                        {item.institution}
                      </h3>
                      <p className="mt-1 text-base font-medium text-text-primary/90">
                        {item.credential}
                        {item.field && !item.credential.includes(item.field)
                          ? ` — ${item.field}`
                          : ""}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="inline-flex items-center gap-1.5 rounded-md border border-border-subtle bg-bg-secondary px-3 py-1.5 text-xs font-semibold text-text-primary">
                        <Calendar className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                        Passing Year: {item.passingYear}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-md border border-accent/30 bg-accent/10 px-3 py-1.5 text-xs font-semibold text-accent">
                        <Award className="h-3.5 w-3.5" aria-hidden="true" />
                        {item.gradeLabel}: {item.gradeValue}
                      </span>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center gap-1.5 text-xs text-text-secondary">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{item.location}</span>
                  </div>

                  <ul className="mt-4 space-y-2 border-t border-border-subtle pt-4 text-sm text-text-secondary">
                    {item.highlights.map((hl) => (
                      <li key={hl} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                          aria-hidden="true"
                        />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Personal Qualities from CV */}
        <div className="mt-16">
          <Reveal>
            <h3 className="font-display text-2xl font-bold text-text-primary">
              {educationContent.qualitiesHeading}
            </h3>
            <p className="mt-2 text-sm text-text-secondary sm:text-base">
              Core work ethic and interpersonal habits highlighted in my CV.
            </p>
          </Reveal>

          <StaggerGrid className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {educationContent.qualities.map((quality) => (
              <StaggerItem key={quality.title}>
                <div className="h-full rounded-xl border border-border-subtle bg-card p-5 transition-colors hover:border-accent/40">
                  <h4 className="font-display text-base font-semibold text-text-primary">
                    {quality.title}
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-text-secondary">
                    {quality.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </div>
    </section>
  );
}

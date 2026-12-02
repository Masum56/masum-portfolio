import * as React from "react";
import { Download, Globe2, Compass } from "lucide-react";
import { aboutContent, personalBrand } from "@/data/portfolio";
import { SectionHeader } from "@/components/section-header";
import { Reveal, StaggerGrid, StaggerItem } from "@/components/motion-primitives";

export function AboutSection() {
  return (
    <section
      id="about"
      className="border-b border-border-subtle bg-bg-secondary py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="01"
          eyebrow="About Me"
          title={aboutContent.heading}
          description={personalBrand.supportingHeadline}
        />

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Personal Intro + Professional Summary */}
          <div className="space-y-6 lg:col-span-7">
            <Reveal>
              <div className="rounded-xl border border-border-subtle bg-card p-6 sm:p-8">
                <h3 className="font-display text-sm font-semibold tracking-[0.14em] text-accent uppercase">
                  Personal Introduction
                </h3>
                <p className="mt-3 text-base leading-relaxed text-text-primary">
                  {aboutContent.personalIntro}
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="rounded-xl border border-border-subtle bg-card p-6 sm:p-8">
                <h3 className="font-display text-sm font-semibold tracking-[0.14em] text-accent-secondary uppercase">
                  Professional Profile Summary
                </h3>
                <p className="mt-3 text-base leading-relaxed text-text-secondary">
                  {aboutContent.professionalSummary}
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-border-subtle pt-5">
                  <a
                    href={personalBrand.cvPath}
                    download={personalBrand.cvDownloadName}
                    className="inline-flex items-center gap-2 rounded-lg bg-accent-solid px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-solid-hover"
                  >
                    <Download className="h-4 w-4" />
                    Download CV (PDF)
                  </a>
                  <span className="text-xs text-text-secondary">
                    Source verified against CV of Md. Moshiur Rahaman Masum
                  </span>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right: Key Pillars, Languages & Hobbies */}
          <div className="space-y-6 lg:col-span-5">
            <StaggerGrid className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              {aboutContent.highlights.map((item) => (
                <StaggerItem key={item.label}>
                  <div className="rounded-xl border border-border-subtle bg-card p-5 transition-colors hover:border-accent/50">
                    <div className="text-xs font-medium tracking-wider text-text-secondary uppercase">
                      {item.label}
                    </div>
                    <div className="mt-1.5 font-display text-base font-semibold text-text-primary">
                      {item.value}
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGrid>

            <Reveal delay={0.12}>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-border-subtle bg-card p-5">
                  <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-accent uppercase">
                    <Globe2 className="h-4 w-4" aria-hidden="true" />
                    Languages
                  </div>
                  <ul className="mt-3 space-y-1.5 text-sm">
                    {aboutContent.languages.map((lang) => (
                      <li
                        key={lang.name}
                        className="flex items-center justify-between text-text-primary"
                      >
                        <span>{lang.name}</span>
                        <span className="text-xs text-text-secondary">
                          {lang.level}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-border-subtle bg-card p-5">
                  <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-accent-secondary uppercase">
                    <Compass className="h-4 w-4" aria-hidden="true" />
                    Interests
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {aboutContent.hobbies.map((hobby) => (
                      <span
                        key={hobby}
                        className="rounded-md border border-border-subtle bg-bg-secondary px-2.5 py-1 text-xs font-medium text-text-primary"
                      >
                        {hobby}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

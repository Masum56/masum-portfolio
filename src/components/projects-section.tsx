"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, FolderGit2, Info } from "lucide-react";
import { motion } from "framer-motion";
import { projectsContent, type ProjectItem } from "@/data/portfolio";
import { SectionHeader } from "@/components/section-header";
import { Reveal, StaggerGrid, StaggerItem } from "@/components/motion-primitives";

function EditorialProjectArtwork({ project }: { project: ProjectItem }) {
  const accentColors: Record<ProjectItem["visualTheme"], { primary: string; secondary: string }> = {
    indigo: { primary: "#818CF8", secondary: "#6366F1" },
    violet: { primary: "#A78BFA", secondary: "#8B5CF6" },
    slate: { primary: "#94A3B8", secondary: "#64748B" },
    emerald: { primary: "#34D399", secondary: "#10B981" },
  };
  const palette = accentColors[project.visualTheme];

  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-bg-secondary p-6">
      {/* Architectural grid */}
      <div
        aria-hidden="true"
        className="editorial-grid-bg pointer-events-none absolute inset-0 opacity-60"
      />

      {/* Top metadata row */}
      <div className="relative z-10 flex items-center justify-between gap-2">
        <span className="rounded border border-border-strong bg-card/90 px-2.5 py-1 text-[11px] font-semibold tracking-wider text-text-primary uppercase">
          {project.status}
        </span>
        <span className="font-display text-[11px] tracking-widest text-text-secondary uppercase">
          Case Study Template
        </span>
      </div>

      {/* Geometric editorial composition */}
      <div className="relative z-10 my-6 flex items-center justify-center">
        <svg
          viewBox="0 0 320 140"
          className="h-32 w-full max-w-[320px] transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          role="img"
          aria-label={project.thumbnailAlt}
        >
          <rect
            x="8"
            y="8"
            width="304"
            height="124"
            rx="8"
            fill="none"
            stroke="currentColor"
            strokeOpacity="0.14"
            strokeWidth="1"
          />
          <line
            x1="8"
            y1="38"
            x2="312"
            y2="38"
            stroke="currentColor"
            strokeOpacity="0.12"
            strokeWidth="1"
          />
          <circle cx="24" cy="23" r="4" fill={palette.primary} />
          <circle cx="38" cy="23" r="4" fill={palette.secondary} fillOpacity="0.5" />
          <rect x="24" y="54" width="128" height="10" rx="2" fill={palette.primary} fillOpacity="0.85" />
          <rect x="24" y="72" width="176" height="6" rx="2" fill="currentColor" fillOpacity="0.22" />
          <rect x="24" y="84" width="144" height="6" rx="2" fill="currentColor" fillOpacity="0.16" />
          <rect
            x="220"
            y="52"
            width="76"
            height="62"
            rx="6"
            fill={palette.secondary}
            fillOpacity="0.14"
            stroke={palette.primary}
            strokeOpacity="0.5"
            strokeWidth="1"
          />
          <path
            d="M235 96 L252 78 L266 90 L282 70"
            fill="none"
            stroke={palette.primary}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {/* Bottom notice */}
      <div className="relative z-10 flex items-center justify-between border-t border-border-subtle pt-3 text-[11px] text-text-secondary">
        <span>Preview placeholder · Replace in src/data/portfolio.ts</span>
      </div>
    </div>
  );
}

export function ProjectsSection() {
  return (
    <section id="projects" className="border-b border-border-subtle py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="04"
          eyebrow="Portfolio"
          title={projectsContent.heading}
          description={projectsContent.subheading}
        />

        <StaggerGrid className="grid gap-8 lg:grid-cols-2">
          {projectsContent.items.map((project, idx) => (
            <StaggerItem key={project.slug}>
              <motion.article
                whileHover={{ y: -3 }}
                transition={{ duration: 0.22 }}
                className="group flex h-full flex-col overflow-hidden rounded-xl border border-border-subtle bg-card transition-colors duration-200 hover:border-accent/60"
              >
                {/* Thumbnail area */}
                <Link
                  href={`/projects/${project.slug}`}
                  className="relative block aspect-[16/10] w-full overflow-hidden border-b border-border-subtle"
                  aria-label={`Open case study for ${project.title}`}
                >
                  {project.thumbnailImage ? (
                    <Image
                      src={project.thumbnailImage}
                      alt={project.thumbnailAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 540px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <EditorialProjectArtwork project={project} />
                  )}
                </Link>

                {/* Content */}
                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-semibold tracking-wider text-accent uppercase">
                        {project.category}
                      </span>
                      <span className="font-display text-text-secondary">
                        PROJECT 0{idx + 1}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-xl font-bold text-text-primary transition-colors group-hover:text-accent sm:text-2xl">
                      <Link href={`/projects/${project.slug}`}>{project.title}</Link>
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-text-secondary sm:text-base">
                      {project.shortDescription}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-border-subtle bg-bg-secondary px-2.5 py-1 text-xs font-medium text-text-secondary"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border-subtle pt-5">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-text-primary transition-colors hover:text-accent"
                    >
                      Read Case Study
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>

                    <div className="flex items-center gap-3 text-xs">
                      {project.liveUrl ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-medium text-text-secondary hover:text-accent"
                        >
                          Live Demo
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      ) : (
                        <span className="text-text-secondary/75">
                          Live URL: Configurable
                        </span>
                      )}

                      {project.githubUrl ? (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-medium text-text-secondary hover:text-accent"
                        >
                          <FolderGit2 className="h-3.5 w-3.5" />
                          GitHub
                        </a>
                      ) : null}
                    </div>
                  </div>
                </div>
              </motion.article>
            </StaggerItem>
          ))}
        </StaggerGrid>

        <Reveal delay={0.1}>
          <div className="mt-8 flex items-start gap-3 rounded-xl border border-border-subtle bg-bg-secondary p-4 text-xs leading-relaxed text-text-secondary sm:text-sm">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
            <p>
              <strong className="font-semibold text-text-primary">
                How to add your real projects:
              </strong>{" "}
              Update the <code className="rounded bg-card px-1.5 py-0.5 text-xs">projectsContent.items</code> array in{" "}
              <code className="rounded bg-card px-1.5 py-0.5 text-xs">src/data/portfolio.ts</code>, add your screenshots to{" "}
              <code className="rounded bg-card px-1.5 py-0.5 text-xs">public/images/projects/</code>, and set{" "}
              <code className="rounded bg-card px-1.5 py-0.5 text-xs">isPlaceholder: false</code> with your live URLs and verified outcomes.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

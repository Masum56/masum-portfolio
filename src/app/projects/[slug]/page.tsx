import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  FolderGit2,
  ImageIcon,
  Info,
} from "lucide-react";
import { projectsContent } from "@/data/portfolio";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projectsContent.items.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projectsContent.items.find((p) => p.slug === slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: project.title,
    description: project.shortDescription,
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
  };
}

export default async function ProjectCaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const project = projectsContent.items.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <article className="py-14 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-sm font-medium text-text-secondary transition-colors hover:text-accent"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Projects
        </Link>

        <header className="mt-8 border-b border-border-subtle pb-8">
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span className="font-semibold tracking-[0.16em] text-accent uppercase">
              {project.category}
            </span>
            <span className="rounded border border-border-strong bg-bg-secondary px-2.5 py-0.5 font-medium text-text-primary">
              {project.status}
            </span>
          </div>

          <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-text-primary sm:text-4xl lg:text-5xl">
            {project.title}
          </h1>

          <p className="mt-4 text-base leading-relaxed text-text-secondary sm:text-lg">
            {project.shortDescription}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-accent-solid px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-accent-solid-hover"
              >
                View Live Demo
                <ArrowUpRight className="h-4 w-4" />
              </a>
            ) : (
              <span className="inline-flex items-center rounded-lg border border-border-subtle bg-bg-secondary px-3.5 py-2 text-xs font-medium text-text-secondary">
                Live Demo URL: Not configured yet
              </span>
            )}

            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-border-strong bg-bg-secondary px-4 py-2 text-sm font-semibold text-text-primary transition-colors hover:border-accent hover:text-accent"
              >
                <FolderGit2 className="h-4 w-4" />
                View Repository
              </a>
            ) : (
              <span className="inline-flex items-center rounded-lg border border-border-subtle bg-bg-secondary px-3.5 py-2 text-xs font-medium text-text-secondary">
                GitHub URL: Not configured yet
              </span>
            )}
          </div>
        </header>

        {project.isPlaceholder ? (
          <div className="mt-8 flex items-start gap-3 rounded-xl border border-accent/30 bg-accent/10 p-4 text-sm text-text-primary">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
            <p>{project.placeholderNotice}</p>
          </div>
        ) : null}

        <div className="mt-10 space-y-10">
          <section>
            <h2 className="font-display text-xl font-bold text-text-primary sm:text-2xl">
              Overview
            </h2>
            <p className="mt-3 text-base leading-relaxed text-text-secondary">
              {project.caseStudy.overview}
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-text-primary sm:text-2xl">
              Problem or Objective
            </h2>
            <p className="mt-3 text-base leading-relaxed text-text-secondary">
              {project.caseStudy.objective}
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-text-primary sm:text-2xl">
              My Approach
            </h2>
            <ul className="mt-4 space-y-3">
              {project.caseStudy.approach.map((step) => (
                <li
                  key={step}
                  className="flex items-start gap-3 rounded-lg border border-border-subtle bg-card p-4 text-sm leading-relaxed text-text-secondary sm:text-base"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                    aria-hidden="true"
                  />
                  <span>{step}</span>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-text-primary sm:text-2xl">
              Tools &amp; Technologies
            </h2>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {project.caseStudy.tools.map((tool) => (
                <span
                  key={tool}
                  className="rounded-md border border-border-strong bg-bg-secondary px-3 py-1.5 text-sm font-medium text-text-primary"
                >
                  {tool}
                </span>
              ))}
            </div>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-text-primary sm:text-2xl">
              Screenshots
            </h2>
            {project.caseStudy.screenshots.length > 0 ? (
              <div className="mt-4 grid gap-6 sm:grid-cols-2">
                {project.caseStudy.screenshots.map((shot) => (
                  <figure
                    key={shot.src}
                    className="overflow-hidden rounded-xl border border-border-subtle bg-card"
                  >
                    <div className="relative aspect-video w-full">
                      <Image
                        src={shot.src}
                        alt={shot.alt}
                        fill
                        sizes="(max-width: 768px) 100vw, 420px"
                        className="object-cover"
                      />
                    </div>
                    <figcaption className="p-3 text-xs text-text-secondary">
                      {shot.caption}
                    </figcaption>
                  </figure>
                ))}
              </div>
            ) : (
              <div className="mt-4 flex flex-col items-center justify-center rounded-xl border border-dashed border-border-strong bg-bg-secondary px-6 py-12 text-center">
                <ImageIcon className="h-8 w-8 text-text-secondary" aria-hidden="true" />
                <p className="mt-3 max-w-md text-sm text-text-secondary">
                  {project.caseStudy.screenshotsNote}
                </p>
              </div>
            )}
          </section>

          <section className="rounded-xl border border-border-subtle bg-card p-6 sm:p-8">
            <h2 className="font-display text-xl font-bold text-text-primary sm:text-2xl">
              Outcome
            </h2>
            {project.caseStudy.verifiedOutcome ? (
              <p className="mt-3 text-base leading-relaxed text-text-primary">
                {project.caseStudy.verifiedOutcome}
              </p>
            ) : (
              <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                No verified outcome recorded yet. In line with transparent portfolio standards, results are only displayed after a project is published and verified.
              </p>
            )}
          </section>
        </div>
      </div>
    </article>
  );
}

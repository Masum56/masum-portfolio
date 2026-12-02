import * as React from "react";
import { Reveal } from "@/components/motion-primitives";

export function SectionHeader({
  index,
  eyebrow,
  title,
  description,
  align = "left",
}: {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}) {
  return (
    <Reveal
      className={
        align === "center"
          ? "mx-auto mb-12 max-w-2xl text-center"
          : "mb-12 max-w-3xl"
      }
    >
      <div
        className={`mb-3 inline-flex items-center gap-3 text-xs font-medium tracking-[0.18em] uppercase text-accent ${
          align === "center" ? "justify-center" : ""
        }`}
      >
        <span className="font-display text-text-secondary">{index}</span>
        <span className="h-px w-6 bg-border-strong" aria-hidden="true" />
        <span>{eyebrow}</span>
      </div>
      <h2 className="font-display text-3xl font-bold tracking-tight text-text-primary sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12]">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-base leading-relaxed text-text-secondary sm:text-lg">
          {description}
        </p>
      ) : null}
    </Reveal>
  );
}

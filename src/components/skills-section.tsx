"use client";

import * as React from "react";
import {
  Blocks,
  Cpu,
  FileSpreadsheet,
  PenTool,
  Search,
  Sparkles,
  Table2,
  Terminal,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";
import { motion } from "framer-motion";
import { skillCategories } from "@/data/portfolio";
import { SectionHeader } from "@/components/section-header";
import { StaggerGrid, StaggerItem } from "@/components/motion-primitives";

const ICON_MAP: Record<string, LucideIcon> = {
  Search,
  TrendingUp,
  PenTool,
  Sparkles,
  Table2,
  FileSpreadsheet,
  Terminal,
  Cpu,
  Blocks,
};

export function SkillsSection() {
  return (
    <section id="skills" className="border-b border-border-subtle py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="02"
          eyebrow="Capabilities"
          title="Skills & Core Competencies"
          description="Practical capabilities drawn directly from my academic training, creative practice, and self-directed technical exploration."
        />

        <StaggerGrid className="grid gap-6 md:grid-cols-2">
          {skillCategories.map((group) => (
            <StaggerItem key={group.id}>
              <div className="flex h-full flex-col rounded-xl border border-border-subtle bg-card p-6 transition-colors duration-200 hover:border-accent/50 sm:p-7">
                <div className="border-b border-border-subtle pb-4">
                  <h3 className="font-display text-sm font-bold tracking-[0.16em] text-accent uppercase">
                    {group.category}
                  </h3>
                  <p className="mt-1 text-sm text-text-secondary">
                    {group.subtitle}
                  </p>
                </div>

                <div className="mt-5 grid gap-3.5">
                  {group.items.map((skill) => {
                    const Icon = ICON_MAP[skill.icon] ?? Sparkles;
                    return (
                      <motion.div
                        key={skill.name}
                        whileHover={{ x: 4 }}
                        transition={{ duration: 0.18 }}
                        className="group flex items-start gap-3.5 rounded-lg border border-border-subtle bg-bg-secondary p-4 transition-colors hover:border-accent/40"
                      >
                        <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-border-subtle bg-card text-accent transition-colors group-hover:border-accent/40">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </div>
                        <div>
                          <h4 className="font-display text-base font-semibold text-text-primary">
                            {skill.name}
                          </h4>
                          <p className="mt-1 text-sm leading-relaxed text-text-secondary">
                            {skill.description}
                          </p>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}

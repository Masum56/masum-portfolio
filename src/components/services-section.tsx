"use client";

import * as React from "react";
import {
  Layers,
  LayoutGrid,
  Palette,
  SearchCheck,
  Share2,
  Wand2,
  type LucideIcon,
} from "lucide-react";
import { motion } from "framer-motion";
import { servicesContent } from "@/data/portfolio";
import { SectionHeader } from "@/components/section-header";
import { Reveal, StaggerGrid, StaggerItem } from "@/components/motion-primitives";

const ICON_MAP: Record<string, LucideIcon> = {
  SearchCheck,
  Share2,
  LayoutGrid,
  Palette,
  Layers,
  Wand2,
};

export function ServicesSection() {
  return (
    <section
      id="services"
      className="border-b border-border-subtle bg-bg-secondary py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="03"
          eyebrow="Service Interests"
          title={servicesContent.heading}
          description={servicesContent.subheading}
        />

        <StaggerGrid className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {servicesContent.items.map((service, idx) => {
            const Icon = ICON_MAP[service.icon] ?? Layers;
            return (
              <StaggerItem key={service.id}>
                <motion.article
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.2 }}
                  className="group flex h-full flex-col justify-between rounded-xl border border-border-subtle bg-card p-6 transition-colors duration-200 hover:border-accent/60"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-border-subtle bg-bg-secondary text-accent transition-colors group-hover:border-accent/40 group-hover:bg-accent-solid group-hover:text-white">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <span className="font-display text-xs font-medium tracking-widest text-text-secondary">
                        0{idx + 1}
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-lg font-bold text-text-primary">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-text-secondary">
                      {service.description}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-border-subtle pt-4">
                    <span className="text-xs font-medium tracking-wider text-accent uppercase">
                      {service.focusTag}
                    </span>
                  </div>
                </motion.article>
              </StaggerItem>
            );
          })}
        </StaggerGrid>

        <Reveal delay={0.1}>
          <p className="mt-8 text-xs text-text-secondary">
            Note: {servicesContent.disclaimer}
          </p>
        </Reveal>
      </div>
    </section>
  );
}

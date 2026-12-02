"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, Download, Mail, MapPin } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { personalBrand } from "@/data/portfolio";
import { EDITORIAL_EASE } from "@/components/motion-primitives";

export function HeroSection() {
  const [titleIndex, setTitleIndex] = React.useState(0);

  React.useEffect(() => {
    const interval = window.setInterval(() => {
      setTitleIndex((prev) => (prev + 1) % personalBrand.animatedTitles.length);
    }, 2800);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-border-subtle pt-12 pb-20 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28"
    >
      {/* Subtle editorial grid backdrop */}
      <div
        aria-hidden="true"
        className="editorial-grid-bg pointer-events-none absolute inset-0 opacity-45 [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)]"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left editorial column */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
              className="mb-5 flex flex-wrap items-center gap-3"
            >
              <span className="inline-flex items-center gap-2 rounded-md border border-border-strong bg-bg-secondary px-3 py-1 text-xs font-semibold tracking-[0.2em] uppercase text-accent">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                {personalBrand.heroLabel}
              </span>

              {personalBrand.availability.show ? (
                <span className="inline-flex items-center gap-1.5 rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-500">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                  {personalBrand.availability.label}
                </span>
              ) : null}
            </motion.div>

            <motion.h1
              initial={{ y: 10 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
              className="font-display text-4xl font-bold tracking-tight text-text-primary sm:text-5xl lg:text-[3.5rem] lg:leading-[1.06]"
            >
              MD. MOSHIUR
              <span className="block">RAHAMAN MASUM</span>
            </motion.h1>

            {/* Animated professional title */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16, ease: EDITORIAL_EASE }}
              className="mt-4 flex h-8 items-center overflow-hidden"
              aria-live="polite"
            >
              <span className="mr-3 text-xs font-semibold tracking-[0.18em] text-text-secondary uppercase">
                Focus:
              </span>
              <AnimatePresence mode="wait">
                <motion.span
                  key={personalBrand.animatedTitles[titleIndex]}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.32, ease: EDITORIAL_EASE }}
                  className="font-display text-sm font-semibold tracking-[0.18em] text-accent uppercase sm:text-base"
                >
                  {personalBrand.animatedTitles[titleIndex]}
                </motion.span>
              </AnimatePresence>
            </motion.div>

            <p className="mt-6 font-display text-xl font-medium tracking-tight text-text-primary sm:text-2xl">
              &ldquo;{personalBrand.primaryHeadline}&rdquo;
            </p>

            <p className="mt-3 max-w-xl text-base leading-relaxed text-text-secondary sm:text-lg">
              {personalBrand.heroSupportingDescription}
            </p>

            {/* CTA Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-lg bg-accent-solid px-5 py-3 text-sm font-semibold text-white transition-all duration-200 hover:bg-accent-solid-hover"
              >
                Explore My Work
                <ArrowDownRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </Link>

              <a
                href={personalBrand.cvPath}
                download={personalBrand.cvDownloadName}
                className="inline-flex items-center gap-2 rounded-lg border border-border-strong bg-bg-secondary px-5 py-3 text-sm font-semibold text-text-primary transition-colors duration-200 hover:border-accent hover:text-accent"
              >
                <Download className="h-4 w-4" />
                Download My CV
              </a>

              <Link
                href="#contact"
                className="inline-flex items-center gap-2 rounded-lg border border-border-subtle px-4 py-3 text-sm font-medium text-text-secondary transition-colors duration-200 hover:border-border-strong hover:text-text-primary"
              >
                <Mail className="h-4 w-4" />
                Contact Me
              </Link>
            </div>

            {/* Editorial metadata strip */}
            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-border-subtle pt-6 text-xs text-text-secondary sm:text-sm">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                {personalBrand.location}
              </span>
              <span aria-hidden="true" className="text-border-strong">
                /
              </span>
              <span>Diploma in Electronics Engineering (2024)</span>
            </div>
          </div>

          {/* Right editorial profile frame */}
          <div className="relative mx-auto w-full max-w-[360px] lg:col-span-5 lg:max-w-[400px]">
            {/* Subtle architectural offset frame */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-3 rounded-2xl border border-accent/25"
            />

            <div className="relative overflow-hidden rounded-xl border border-border-strong bg-card p-3 shadow-xl">
              <div className="relative aspect-[346/440] w-full overflow-hidden rounded-lg bg-bg-secondary">
                <Image
                  src={personalBrand.profileImage.src}
                  alt={personalBrand.profileImage.alt}
                  width={personalBrand.profileImage.width}
                  height={personalBrand.profileImage.height}
                  priority
                  fetchPriority="high"
                  sizes="(max-width: 768px) 346px, 380px"
                  className="h-full w-full object-cover object-top"
                />
                {/* Subtle bottom gradient scrim for caption legibility */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/55 to-transparent"
                />
                <div className="absolute right-3 bottom-3 left-3 flex items-center justify-between text-xs text-white/90">
                  <span className="font-display font-medium tracking-wider uppercase">
                    {personalBrand.brandName}
                  </span>
                  <span className="rounded bg-black/45 px-2 py-0.5 text-[11px] backdrop-blur-xs">
                    Rajshahi, BD
                  </span>
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between border-t border-border-subtle pt-3 text-xs">
                <span className="font-medium text-text-primary">
                  {personalBrand.identity}
                </span>
                <span className="font-display text-accent">EST. 2024</span>
              </div>
            </div>

            {/* Subtle floating accent tag */}
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="mt-4 flex items-center justify-between rounded-lg border border-border-subtle bg-bg-secondary px-4 py-2.5 text-xs shadow-sm sm:absolute sm:-left-6 sm:bottom-14 sm:mt-0 sm:gap-3"
            >
              <span className="h-2 w-2 rounded-full bg-accent-secondary" aria-hidden="true" />
              <span className="font-medium text-text-primary">
                SEO · Design · Prompt Eng.
              </span>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

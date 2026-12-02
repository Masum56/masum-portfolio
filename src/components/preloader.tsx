"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { personalBrand } from "@/data/portfolio";

export function Preloader() {
  const shouldReduceMotion = useReducedMotion();
  const [visible, setVisible] = React.useState(false);

  React.useEffect(() => {
    if (shouldReduceMotion) return;

    const alreadyShown = sessionStorage.getItem("masum-intro-seen");
    if (alreadyShown) return;

    setVisible(true);
    sessionStorage.setItem("masum-intro-seen", "1");

    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 900);

    return () => window.clearTimeout(timer);
  }, [shouldReduceMotion]);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          key="editorial-intro"
          initial={{ opacity: 0, y: -14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -14, transition: { duration: 0.25 } }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden="true"
          className="pointer-events-none fixed top-4 left-1/2 z-50 -translate-x-1/2"
        >
          <div className="flex flex-col items-center gap-1.5 rounded-lg border border-border-strong bg-card/95 px-4 py-2 shadow-lg backdrop-blur-md">
            <div className="flex items-center gap-2.5 text-xs">
              <span className="font-display font-bold tracking-tight text-text-primary">
                {personalBrand.brandName.slice(0, -1)}
                <span className="text-accent">.</span>
              </span>
              <span className="text-border-strong">|</span>
              <span className="text-[11px] font-medium text-text-secondary">
                {personalBrand.primaryHeadline}
              </span>
            </div>
            <div className="h-[2px] w-full overflow-hidden rounded-full bg-border-subtle">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full origin-left bg-accent"
              />
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

/**
 * Footer entrance: a fade-in (~1s, no movement) when the panel scrolls
 * into view, matching the reference footer. Same hydration contract as Reveal:
 * the tree never depends on `prefers-reduced-motion`; it only changes how the
 * element reaches "visible".
 */
export function FooterFade({ children, className }: { children: ReactNode; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0 }}
      animate={reduce ? { opacity: 1 } : undefined}
      whileInView={reduce ? undefined : { opacity: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: reduce ? 0 : 1.0, ease: [0.22, 0.61, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import type { ReactNode } from "react";
import { MOTION } from "@/lib/motion";

/**
 * The single scroll reveal (DD § 1.8, § 3.4).
 *
 * Hydration contract: the rendered tree is identical on server and client,
 * with or without `prefers-reduced-motion`. `useReducedMotion()` never swaps
 * the element; it only changes *how* the element reaches "visible" (zero
 * duration, triggered on mount instead of on scroll). Neither prop is part of
 * the SSR markup, so there is nothing to mismatch.
 */

type As =
  | "div"
  | "section"
  | "article"
  | "figure"
  | "ul"
  | "ol"
  | "li"
  | "p"
  | "h2"
  | "h3"
  /** Legacy keys, kept permanently: `/presentation-design` and the tabled Flux page. */
  | "h1"
  | "span";

// Module scope: never `motion.create()` (or a lookup that creates) during render.
const motionComponents = {
  div: motion.div,
  section: motion.section,
  article: motion.article,
  figure: motion.figure,
  ul: motion.ul,
  ol: motion.ol,
  li: motion.li,
  p: motion.p,
  h2: motion.h2,
  h3: motion.h3,
  h1: motion.h1,
  span: motion.span,
} satisfies Record<As, unknown>;

const variants: Variants = {
  hidden: { opacity: 0, y: MOTION.revealY },
  visible: { opacity: 1, y: 0 },
};

interface RevealProps {
  children: ReactNode;
  as?: As;
  /** Stagger offset in seconds. Clamped to `MOTION.maxStagger`. */
  delay?: number;
  className?: string;
  id?: string;
  role?: string;
  "aria-label"?: string;
  "aria-labelledby"?: string;
  /** @deprecated No-op. Kept permanently: legacy and tabled Flux pages pass it. */
  direction?: "up" | "left" | "scale";
  /** @deprecated No-op. Kept permanently: legacy pages pass it. */
  duration?: number;
}

export function Reveal({
  children,
  as = "div",
  delay = 0,
  className,
  id,
  role,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledby,
}: RevealProps) {
  const reduce = useReducedMotion();
  // Cast to one member of the union so JSX accepts the shared motion props.
  const Component = motionComponents[as] as typeof motion.div;

  return (
    <Component
      data-reveal=""
      id={id}
      role={role}
      aria-label={ariaLabel}
      aria-labelledby={ariaLabelledby}
      className={className}
      initial="hidden"
      // Reduced motion: no scroll-linked reveal at all. Content is shown on
      // mount with zero duration, so nothing waits for a scroll to appear.
      animate={reduce ? "visible" : undefined}
      whileInView={reduce ? undefined : "visible"}
      viewport={{ once: true, amount: MOTION.revealAmount, margin: MOTION.revealMargin }}
      variants={variants}
      transition={
        reduce
          ? { duration: 0 }
          : {
              duration: MOTION.reveal.duration,
              delay: Math.min(Math.max(delay, 0), MOTION.maxStagger),
              ease: MOTION.reveal.ease,
            }
      }
    >
      {children}
    </Component>
  );
}

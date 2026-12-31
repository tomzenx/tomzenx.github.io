"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";

const SEGMENTS = 5;

/**
 * Five-segment proficiency bar. Segments fill in one after another when the
 * bar scrolls into view: the parent watches the viewport and the filled
 * segments inherit its variant, staggered. (Observing the scaled segments
 * themselves would never reach full visibility.) The meter role exposes the
 * score to assistive tech; the animation is visual only. Same hydration
 * contract as Reveal: the tree never depends on `prefers-reduced-motion`,
 * only how it reaches "filled".
 */
const fill: Variants = {
  hidden: { scaleX: 0 },
  visible: (n: number) => ({
    scaleX: 1,
    transition: { duration: 0.7, delay: n * 0.16, ease: [0.22, 0.61, 0.36, 1] },
  }),
};

export function SkillMeter({
  name,
  level,
  fillClass,
}: {
  name: string;
  level: number;
  /** Tailwind bg class for the filled segments (palette accent). */
  fillClass: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      role="meter"
      aria-label={`${name} proficiency`}
      aria-valuemin={0}
      aria-valuemax={SEGMENTS}
      aria-valuenow={level}
      aria-valuetext={`${level} of ${SEGMENTS}`}
      className="flex w-36 shrink-0 gap-1 quiet-md:w-48"
      initial="hidden"
      animate={reduce ? "visible" : undefined}
      whileInView={reduce ? undefined : "visible"}
      viewport={{ once: true, amount: 0.8 }}
    >
      {Array.from({ length: SEGMENTS }, (_, n) => (
        <div key={n} className="h-2 flex-1 overflow-hidden rounded-quiet-full bg-quiet-hairline">
          {n < level && (
            <motion.div
              custom={reduce ? 0 : n}
              variants={fill}
              transition={reduce ? { duration: 0 } : undefined}
              className={`size-full origin-left rounded-quiet-full ${fillClass}`}
            />
          )}
        </div>
      ))}
    </motion.div>
  );
}

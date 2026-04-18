"use client";

import { motion, useReducedMotion } from "framer-motion";
import useMeasure from "react-use-measure";
import type { ReactNode } from "react";

interface InfiniteSliderProps {
  children: ReactNode;
  speed?: number;
  speedOnHover?: number;
  className?: string;
}

export function InfiniteSlider({
  children,
  speed = 60,
  speedOnHover = 20,
  className,
}: InfiniteSliderProps) {
  const [ref, { width }] = useMeasure();
  const shouldReduce = useReducedMotion();

  const duration = width > 0 ? width / speed : 30;
  const hoverDuration = width > 0 ? width / speedOnHover : 90;

  return (
    <div className={`overflow-hidden ${className ?? ""}`}>
      <motion.div
        ref={ref}
        className="flex w-max"
        animate={
          shouldReduce ? undefined : { x: [0, -(width / 2)] }
        }
        transition={
          shouldReduce
            ? undefined
            : {
                x: {
                  duration,
                  repeat: Infinity,
                  ease: "linear",
                },
              }
        }
        whileHover={
          shouldReduce
            ? undefined
            : {
                transition: {
                  x: {
                    duration: hoverDuration,
                    repeat: Infinity,
                    ease: "linear",
                  },
                },
              }
        }
      >
        {children}
        {children}
      </motion.div>
    </div>
  );
}

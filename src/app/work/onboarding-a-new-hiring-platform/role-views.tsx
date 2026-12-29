"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { MOTION } from "@/lib/motion";
import { caption, plate } from "@/components/case-study/sketch-kit";

// The hub wireframe. One window, one address, three views: the layout shifts
// with the role. Wireframe only: the words are the role and section names from
// the page copy. The window is decorative (aria-hidden); the role buttons and
// the caption carry the meaning.

export const roles = ["Recruiters", "Hiring managers", "Interviewers"] as const;
export type Role = (typeof roles)[number];

/** Browser chrome: three dots and an address pill. Pass `bare` to drop the pill. */
export function Window({ children, bare }: { children: ReactNode; bare?: boolean }) {
  return (
    <div
      aria-hidden="true"
      className="overflow-hidden rounded-quiet-md border-2 border-quiet-ink bg-quiet-canvas text-start"
    >
      <div className="flex items-center gap-1.5 border-b-2 border-quiet-ink px-3 py-2">
        {[0, 1, 2].map((i) => (
          <span key={i} className="size-2 rounded-full border-[1.5px] border-quiet-ink" />
        ))}
        {!bare && (
          <span className="ms-3 h-4 flex-1 rounded-full border-[1.5px] border-quiet-ink px-2">
            <span className="mt-[3px] block h-1.5 w-1/3 rounded-full bg-quiet-ink/30" />
          </span>
        )}
      </div>
      <div className="p-3 quiet-md:p-5">{children}</div>
    </div>
  );
}

type Part = "Training" | "Workflows" | "Resources";

// One layout per role. The same three tiles exist in every view; only their
// place, size, and fill change, so switching roles moves them instead of
// swapping the page. Bars are four slots per tile; 0 means the slot is empty.
const views: Record<
  Role,
  {
    nav: number;
    overview: number;
    grid: string;
    order: { part: Part; span?: boolean }[];
    bars: Record<Part, number[]>;
  }
> = {
  Recruiters: {
    nav: 4,
    overview: 72,
    grid: "grid-cols-3",
    order: [{ part: "Training" }, { part: "Workflows" }, { part: "Resources" }],
    bars: { Training: [100, 66, 50, 0], Workflows: [100, 75, 50, 0], Resources: [100, 66, 75, 0] },
  },
  "Hiring managers": {
    nav: 3,
    overview: 56,
    grid: "grid-cols-2",
    order: [{ part: "Workflows", span: true }, { part: "Training" }, { part: "Resources" }],
    bars: { Training: [100, 66, 0, 0], Workflows: [100, 83, 66, 50], Resources: [100, 75, 0, 0] },
  },
  Interviewers: {
    nav: 2,
    overview: 48,
    grid: "grid-cols-1",
    order: [{ part: "Training" }, { part: "Resources" }, { part: "Workflows" }],
    bars: { Training: [100, 75, 0, 0], Workflows: [50, 0, 0, 0], Resources: [66, 50, 0, 0] },
  },
};

/** The content of one role's view. Same address, different arrangement. */
export function RoleView({ role, fixed }: { role: Role; fixed?: boolean }) {
  const reduced = useReducedMotion();
  const view = views[role];
  const move = reduced ? { duration: 0 } : { duration: MOTION.slow, ease: MOTION.easeOut };
  return (
    <div className={fixed ? "min-h-[19rem] quiet-md:min-h-[19.5rem]" : undefined}>
      <div className="flex items-center">
        <p className="text-quiet-body">
          <motion.strong
            key={role}
            initial={false}
            animate={{ opacity: 1 }}
            className="font-semibold"
          >
            {role}
          </motion.strong>
        </p>
        <span className="flex flex-1 items-center justify-end">
          {[0, 1, 2, 3].map((i) => (
            <motion.span
              key={i}
              initial={false}
              animate={{
                width: i < view.nav ? 32 : 0,
                marginLeft: i < view.nav ? 8 : 0,
                opacity: i < view.nav ? 1 : 0,
              }}
              transition={move}
              className="h-1.5 rounded-full bg-quiet-ink/30"
            />
          ))}
        </span>
      </div>
      <motion.div
        initial={false}
        animate={{ height: view.overview }}
        transition={move}
        className="mt-3 flex items-center justify-center rounded-quiet-md border-2 border-quiet-ink bg-quiet-canvas-alt text-quiet-body-sm text-quiet-ink"
      >
        Overview
      </motion.div>
      <ul role="list" className={`mt-3 grid gap-2 quiet-md:gap-3 ${view.grid}`}>
        {view.order.map(({ part, span }) => (
          <motion.li
            key={part}
            layout
            transition={{ layout: move }}
            style={{ borderRadius: 12 }}
            className={`border-2 border-quiet-ink bg-quiet-canvas p-3 ${span ? "col-span-2" : ""}`}
          >
            <motion.p
              layout="position"
              transition={{ layout: move }}
              className="text-quiet-body-sm"
            >
              <strong className="font-semibold">{part}</strong>
            </motion.p>
            <span className="mt-1 block">
              {view.bars[part].map((w, i) => (
                <motion.span
                  key={i}
                  initial={false}
                  animate={{
                    width: `${w}%`,
                    height: w ? 6 : 0,
                    marginTop: w ? 6 : 0,
                    opacity: w ? 1 : 0,
                  }}
                  transition={move}
                  className="block rounded-full bg-quiet-ink/20"
                />
              ))}
            </span>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}

const STEP_MS = 4200;

export function HubRolesDiagram() {
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { margin: "0px 0px -15% 0px" });
  const auto = playing && !reduced && inView;

  useEffect(() => {
    if (!auto) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % roles.length), STEP_MS);
    return () => clearInterval(id);
  }, [auto]);

  const role = roles[index];
  return (
    <figure ref={ref} aria-labelledby="hub-detail-caption" className={plate}>
      <div className="mx-auto max-w-2xl">
        <div
          className="flex flex-wrap items-center justify-center gap-2"
          role="group"
          aria-label="Choose a role view"
        >
          {roles.map((r, i) => (
            <button
              key={r}
              type="button"
              aria-pressed={i === index}
              onClick={() => {
                setIndex(i);
                setPlaying(false);
              }}
              className={`min-h-11 rounded-quiet-full border-2 border-quiet-ink px-4 text-quiet-body-sm transition-colors ${i === index ? "bg-quiet-ink text-quiet-canvas" : "bg-quiet-canvas text-quiet-ink"}`}
            >
              {r}
            </button>
          ))}
          {
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              className="min-h-11 rounded-quiet-full px-3 text-quiet-body-sm text-quiet-ink underline underline-offset-4 motion-reduce:hidden"
            >
              {playing ? "Pause" : "Play"}
            </button>
          }
        </div>
        <div className="mt-6">
          <Window>
            <RoleView role={role} fixed />
          </Window>
        </div>
      </div>
      <figcaption id="hub-detail-caption" className={caption}>
        One address, three views: the hub cycles through Recruiters, Hiring managers, and
        Interviewers, each with its own layout.
      </figcaption>
    </figure>
  );
}

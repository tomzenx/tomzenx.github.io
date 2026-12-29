import type { ReactNode } from "react";

// Shared editorial linework primitives for case-study figures. Labels live in
// HTML. Ink is the default stroke; the Quiet link blue marks the one thing that
// is correct or missing in a drawing. Every drawing is decorative (aria-hidden).

export function Sketch({
  viewBox,
  className,
  testId,
  children,
}: {
  viewBox: string;
  className?: string;
  testId?: string;
  children: ReactNode;
}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={viewBox}
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      data-testid={testId}
    >
      {children}
    </svg>
  );
}

export function Line({ d, blue, dash, fill }: { d: string; blue?: boolean; dash?: boolean; fill?: boolean }) {
  return (
    <path
      d={d}
      className={fill ? "fill-quiet-canvas-alt" : undefined}
      style={blue ? { stroke: "var(--color-quiet-link)" } : undefined}
      strokeDasharray={dash ? "6 5" : undefined}
      vectorEffect="non-scaling-stroke"
    />
  );
}

// Slightly wobbled rectangle and line, so the linework stays hand-drawn.
export const box = (x: number, y: number, w: number, h: number) =>
  `M${x} ${y + 1} Q${x + w / 2} ${y - 2} ${x + w} ${y} L${x + w + 1} ${y + h / 2} L${x + w} ${y + h} Q${x + w / 2} ${y + h + 2} ${x} ${y + h - 1} L${x - 1} ${y + h / 2} Z`;
export const ln = (x1: number, y1: number, x2: number, y2: number) =>
  `M${x1} ${y1} Q${(x1 + x2) / 2} ${(y1 + y2) / 2 - 1.5} ${x2} ${y2}`;

/** One person, for the human approval role in the workflow. */
export function PersonSketch({ className }: { className?: string }) {
  return (
    <Sketch viewBox="6 14 66 80" className={className}>
      <Line d="M12 85 Q15 66 34 63 L35 55 C22 47 24 25 36 22 C53 16 61 29 55 44 Q53 51 46 55 L47 63 Q62 65 67 83" />
    </Sketch>
  );
}

export function ArrowSketch({
  kind = "down",
  className,
}: {
  kind?: "down" | "across" | "both-horizontal" | "both-vertical";
  className?: string;
}) {
  const geometry = {
    down: { box: "0 0 40 60", d: "M19 4 Q12 24 22 51 M12 42 L22 53 L29 40" },
    across: { box: "0 0 120 50", d: "M5 31 Q54 8 111 25 M99 15 L113 25 L99 33" },
    "both-horizontal": {
      box: "0 0 120 50",
      d: "M12 17 Q59 5 108 17 M96 9 L109 17 L96 25 M108 34 Q59 46 12 34 M24 26 L11 34 L24 42",
    },
    "both-vertical": {
      box: "0 0 40 60",
      d: "M12 48 Q4 30 12 12 M4 25 L12 11 L20 25 M28 12 Q36 30 28 48 M20 35 L28 49 L36 35",
    },
  }[kind];
  return (
    <Sketch viewBox={geometry.box} className={className}>
      <Line d={geometry.d} />
    </Sketch>
  );
}


// Small diagram text uses ink (not ink-secondary): 7:1+ on the canvas-alt plate.
export const caption = "mx-auto mt-4 max-w-quiet-prose text-center text-quiet-body-sm text-quiet-ink";
export const plate = "mx-auto my-12 max-w-quiet-wide rounded-quiet-lg bg-quiet-canvas-alt p-4 quiet-md:p-12";

/** Step label inside a diagram: always <p><strong>, never a heading. */
export function Label({ children, small }: { children: ReactNode; small?: boolean }) {
  return (
    <p className={`mt-3 ${small ? "text-quiet-body-sm quiet-md:text-quiet-body" : "text-quiet-body"}`}>
      <strong className="font-semibold">{children}</strong>
    </p>
  );
}

/** Wireframe block: dashed ink outline, existing words only. */
export const wire = "rounded-quiet-md border-2 border-dashed border-quiet-ink px-2 py-1.5 text-quiet-body-sm text-quiet-ink";

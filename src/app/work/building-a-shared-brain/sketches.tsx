import type { ReactNode } from "react";

// Original editorial linework, local to this article. Labels live in HTML.
// Ink is the default stroke; the Quiet link blue marks the one thing that is
// correct or missing in a drawing. Every drawing is decorative (aria-hidden).

function Sketch({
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

function Line({ d, blue, dash, fill }: { d: string; blue?: boolean; dash?: boolean; fill?: boolean }) {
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
const box = (x: number, y: number, w: number, h: number) =>
  `M${x} ${y + 1} Q${x + w / 2} ${y - 2} ${x + w} ${y} L${x + w + 1} ${y + h / 2} L${x + w} ${y + h} Q${x + w / 2} ${y + h + 2} ${x} ${y + h - 1} L${x - 1} ${y + h / 2} Z`;
const ln = (x1: number, y1: number, x2: number, y2: number) =>
  `M${x1} ${y1} Q${(x1 + x2) / 2} ${(y1 + y2) / 2 - 1.5} ${x2} ${y2}`;

/** The four other designers: four distinct head-and-shoulders silhouettes. */
export function HeadsSketch({ className }: { className?: string }) {
  return (
    <Sketch viewBox="0 0 260 100" className={className}>
      <Line d="M12 85 Q15 66 34 63 L35 55 C22 47 24 25 36 22 C53 16 61 29 55 44 Q53 51 46 55 L47 63 Q62 65 67 83" />
      <Line d="M77 83 Q77 65 96 61 L97 54 Q86 47 87 34 C83 19 101 12 112 20 Q126 27 119 43 Q118 51 109 55 L110 62 Q129 65 130 85" />
      <Line d="M144 86 Q145 67 162 64 L164 55 Q154 49 154 36 Q151 19 168 20 C187 18 189 42 178 53 L176 63 Q195 66 197 84" />
      <Line d="M208 85 Q209 68 226 64 L228 56 C215 49 214 27 227 24 Q246 15 251 33 Q254 48 240 56 L239 65 Q254 68 257 86" />
    </Sketch>
  );
}

/** One person, for the human approval role in the workflow. */
export function PersonSketch({ className }: { className?: string }) {
  return (
    <Sketch viewBox="6 14 66 80" className={className}>
      <Line d="M12 85 Q15 66 34 63 L35 55 C22 47 24 25 36 22 C53 16 61 29 55 44 Q53 51 46 55 L47 63 Q62 65 67 83" />
    </Sketch>
  );
}

/** Oversized frame: the full design, running past the context limit. Past the limit is what was lost. */
export function OversizedFrameSketch({ className }: { className?: string }) {
  return (
    <Sketch viewBox="0 0 200 140" className={className}>
      <Line d="M55 140 L55 8 Q100 3 145 8 L145 140" />
      <Line d={box(63, 15, 74, 16)} />
      <Line d={box(63, 38, 74, 30)} />
      <Line d="M63 38 L137 68 M137 38 L63 68" />
      <Line d={ln(63, 78, 137, 78) + ln(63, 86, 115, 86)} />
      <Line d="M38 94 L162 94" dash />
      <Line d={box(63, 103, 22, 16) + box(89, 103, 22, 16) + box(115, 103, 22, 16)} blue />
      <Line d={ln(63, 128, 137, 128)} blue />
    </Sketch>
  );
}

/** Sparse metadata: a thin tree of empty boxes. With `lens`, one child region is inspected. */
export function MetadataTreeSketch({ lens, className }: { lens?: boolean; className?: string }) {
  return (
    <Sketch viewBox="0 0 200 140" className={className}>
      <Line d={box(70, 8, 60, 20)} />
      <Line d="M100 28 L100 44 M40 44 L160 44 M40 44 L40 58 M100 44 L100 58 M160 44 L160 58" />
      <Line d={box(18, 58, 44, 22) + box(78, 58, 44, 22) + box(138, 58, 44, 22)} />
      <Line d="M40 80 L40 94 M160 80 L160 94" />
      <Line d={box(28, 94, 24, 14) + box(148, 94, 24, 14)} />
      {lens && (
        <>
          <circle cx="112" cy="76" r="26" vectorEffect="non-scaling-stroke" style={{ stroke: "var(--color-quiet-link)" }} />
          <Line d="M131 95 L152 120" blue />
        </>
      )}
    </Sketch>
  );
}

/** Retrieve full context in batches: a stack of full-detail frames. */
export function BatchesSketch({ className }: { className?: string }) {
  return (
    <Sketch viewBox="0 0 200 140" className={className}>
      <Line d={box(28, 8, 90, 100)} fill />
      <Line d={box(46, 20, 90, 100)} fill />
      <Line d={box(64, 32, 90, 100)} fill />
      <Line d={box(72, 40, 74, 18)} blue />
      <Line d={box(72, 64, 36, 26)} blue />
      <Line d={ln(114, 68, 146, 68) + ln(114, 78, 140, 78) + ln(114, 88, 146, 88)} blue />
      <Line d={ln(72, 100, 146, 100) + ln(72, 110, 128, 110)} />
      <Line d="M164 24 L164 52 M156 44 L164 54 L172 44" />
    </Sketch>
  );
}

const blocks = (x: number, y: number) =>
  box(x + 6, y + 8, 58, 26) +
  ln(x + 6, y + 44, x + 64, y + 44) +
  box(x + 6, y + 54, 16, 30) +
  box(x + 27, y + 54, 16, 30) +
  box(x + 48, y + 54, 16, 30);

/** Build from references: a small reference page pinned beside the page being assembled. */
export function BuildFromReferenceSketch({ className }: { className?: string }) {
  return (
    <Sketch viewBox="0 0 200 140" className={className}>
      <Line d={box(8, 20, 46, 60)} />
      <Line d={ln(14, 30, 48, 30) + ln(14, 40, 48, 40) + ln(14, 50, 40, 50)} blue />
      <Line d="M58 50 Q70 44 82 50 M74 42 L83 50 L74 58" />
      <Line d={box(92, 10, 100, 120)} />
      <Line d={box(100, 18, 84, 30)} />
      <Line d={box(100, 56, 40, 22)} />
      <Line d={box(100, 88, 24, 28) + box(130, 88, 24, 28) + box(160, 88, 24, 28)} />
    </Sketch>
  );
}

/** Compare structure: reference page and live page, aligned region by region. */
export function CompareSketch({ className }: { className?: string }) {
  return (
    <Sketch viewBox="0 0 200 140" className={className}>
      <Line d={box(10, 10, 70, 112)} />
      <Line d={blocks(10, 10)} />
      <Line d={box(120, 10, 70, 112)} />
      <Line d={blocks(120, 10)} />
      <Line d="M84 28 L116 28 M84 54 L116 54 M84 82 L116 82" dash />
      <Line d="M90 108 L98 116 L112 100" blue />
    </Sketch>
  );
}

/** Prepare: a plan sheet with a checklist. */
export function PlanSketch({ className }: { className?: string }) {
  return (
    <Sketch viewBox="0 0 200 140" className={className}>
      <Line d={box(55, 8, 90, 124)} />
      <Line d={ln(66, 24, 120, 24)} />
      <Line d={box(66, 44, 12, 12) + ln(88, 50, 134, 50)} />
      <Line d={box(66, 72, 12, 12) + ln(88, 78, 126, 78)} />
      <Line d={box(66, 100, 12, 12) + ln(88, 106, 130, 106)} />
    </Sketch>
  );
}

/** Build: a page of code. */
export function CodePageSketch({ className }: { className?: string }) {
  return (
    <Sketch viewBox="0 0 200 140" className={className}>
      <Line d={box(40, 8, 120, 124)} />
      <Line d={ln(54, 24, 120, 24) + ln(54, 34, 100, 34)} />
      <Line d="M78 62 L60 80 L78 98 M122 62 L140 80 L122 98 M107 58 L93 102" />
      <Line d={ln(54, 118, 90, 118)} />
    </Sketch>
  );
}

/** Review: a page under a magnifier. */
export function ReviewSketch({ className }: { className?: string }) {
  return (
    <Sketch viewBox="0 0 200 140" className={className}>
      <Line d={box(36, 8, 94, 124)} />
      <Line d={ln(48, 26, 116, 26) + ln(48, 40, 104, 40) + ln(48, 54, 116, 54) + ln(48, 68, 96, 68)} />
      <circle cx="132" cy="88" r="28" vectorEffect="non-scaling-stroke" />
      <Line d="M152 108 L174 130" />
      <Line d="M120 88 L129 97 L146 78" />
    </Sketch>
  );
}

/** Improve: a new line written back into the shared notebook. */
export function NotebookWriteSketch({ className }: { className?: string }) {
  return (
    <Sketch viewBox="0 0 200 140" className={className}>
      <Line d={box(18, 52, 82, 80)} fill />
      <Line d={box(100, 52, 82, 80)} fill />
      <Line d={ln(30, 72, 88, 72) + ln(30, 86, 88, 86) + ln(30, 100, 76, 100)} />
      <Line d={ln(112, 72, 170, 72) + ln(112, 86, 160, 86)} />
      <Line d={ln(112, 108, 170, 108)} blue />
      <Line d="M141 6 Q137 26 141 42 M131 32 L141 44 L151 32" />
    </Sketch>
  );
}

/** Approval gate: two posts and a check, sat on the Review arrow. */
export function GateSketch({ className }: { className?: string }) {
  return (
    <Sketch viewBox="0 0 40 60" className={className}>
      <Line d="M7 58 L7 6 M33 58 L33 6" />
      <Line d="M11 32 L19 42 L30 22" blue />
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

/** Return loops under the workflow row. Column centres sit at 50/150/250/350 of 400. */
export function WorkflowLoopSketch({ className }: { className?: string }) {
  return (
    <Sketch viewBox="0 0 400 64" className={className} testId="workflow-loop">
      <Line d="M250 4 C250 38 150 38 150 8 M143 18 L150 6 L158 18" />
      <Line d="M350 4 C350 62 50 62 50 8 M43 18 L50 6 L58 18" />
    </Sketch>
  );
}

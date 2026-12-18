import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

/**
 * NumberHook (DD § 3.24, moments M2 / M3). One full-viewport statement per
 * case study, built from approved facts only. Its own block between the Key
 * decisions <section> and the Highlight <section>, on canvas, ≥2 viewports
 * from the top. Not a <section> (no heading), never inside the tint band,
 * never wrapped in Reveal, at most one per page.
 *
 * Server component, CSS only (`globals.css` → "Iteration 2: moments"). The
 * static style IS the final frame: the real value, the filled dots, the full
 * rule, both lines. Inside the gate (≥35em tall) the stage pins for `--quiet-hook-scrub` (50svh)
 * and every motion ends by `contain 75%` (the last 25% is a hold).
 *
 * `count`: the final value is real text in SSR (crawlers, AT, no-JS read
 * "11 of 96"). The animated digits are CSS-generated content in an
 * `aria-hidden` overlay, built from `from…value` only, so they can never
 * pass the approved value.
 */

type CountProps = {
  variant: "count";
  /** Final, accurate value, 0–99. Rendered as real text. */
  value: number;
  /** Where the counter starts. Default 0. Must be below `value`. */
  from?: number;
  /** After the numeral, e.g. "of 96". Writer slot. */
  context: string;
  /** Above the numeral, e.g. "Phase 1". Writer slot. */
  eyebrow?: string;
  /** One sentence. Writer slot. */
  caption: string;
  /** Dot grid (12 columns). Dev-time assert: `filled === value`. */
  grid?: { total: number; filled: number };
  /** Layout only (margins). */
  className?: string;
};

type TimelineProps = {
  variant: "timeline";
  start: { eyebrow: string; line: string };
  middle: { label: string };
  end: { eyebrow: string; line: string };
  /** Layout only (margins). */
  className?: string;
};

export type NumberHookProps = CountProps | TimelineProps;

type Vars = CSSProperties & Record<`--${string}`, string | number>;

// CSS string escapes, 6-digit form so a following digit can't extend them.
const NEWLINE = "\\00000A";
const BLANK = "\\0000A0"; // no-break space: keeps an empty tens line 1em tall

/** One strip per digit position: `"0\A1\A…"` as a CSS string (never DOM text). */
function odometerStrips(from: number, value: number): string[] {
  const width = String(value).length;
  const steps = Array.from({ length: value - from + 1 }, (_, k) =>
    String(from + k).padStart(width, " "),
  );
  return Array.from({ length: width }, (_, pos) => {
    const lines = steps.map((n) => (n[pos] === " " ? BLANK : n[pos]));
    return `"${lines.join(NEWLINE)}"`;
  });
}

function assertCount({ value, from = 0, grid }: CountProps) {
  if (process.env.NODE_ENV === "production") return;
  if (!Number.isInteger(value) || value < 0 || value > 99) {
    throw new Error(`NumberHook: value must be an integer 0–99 (got ${value}).`);
  }
  if (!Number.isInteger(from) || from < 0) {
    throw new Error(`NumberHook: from must be a non-negative integer (got ${from}).`);
  }
  if (from >= value) {
    throw new Error(`NumberHook: from must be < value (got from ${from}, value ${value}).`);
  }
  if (grid && (grid.filled !== value || grid.total < grid.filled)) {
    throw new Error(
      `NumberHook: grid.filled (${grid.filled}) must equal value (${value}) and fit in grid.total (${grid.total}).`,
    );
  }
}

function CountHook(props: CountProps) {
  assertCount(props);
  const { value, from = 0, context, eyebrow, caption, grid, className } = props;
  const steps = value - from + 1;

  return (
    <div
      className={cn("quiet-hook", className)}
      data-moment="hook-count"
      style={{ "--q-steps": steps } as Vars}
    >
      <figure className="quiet-hook-stage px-quiet-gutter py-quiet-section text-center">
        {eyebrow && (
          <p className="text-quiet-body font-semibold text-quiet-study-accent">{eyebrow}</p>
        )}
        <p className="mt-2 text-quiet-numeral tabular-nums">
          <span className="relative inline-block text-quiet-study-vivid">
            <span className="quiet-hook-value">{value}</span>
            <span className="quiet-hook-odometer" aria-hidden="true">
              {odometerStrips(from, value).map((strip, i) => (
                <span key={i} className="quiet-hook-digit">
                  <span className="quiet-hook-strip" style={{ "--q-strip": strip } as Vars} />
                </span>
              ))}
            </span>
          </span>
          <span className="ps-3 text-quiet-h2 text-quiet-ink"> {context}</span>
        </p>
        {grid && (
          <div className="quiet-hook-grid mx-auto mt-10" aria-hidden="true">
            {Array.from({ length: grid.total }, (_, i) => {
              const on = i < grid.filled;
              // Dots below `from` are filled from the start; the rest fill in
              // step with the counter (dot i completes as it turns to i + 1).
              const scrub = on && i >= from;
              return (
                <span
                  key={i}
                  className="quiet-dot rounded-quiet-full bg-quiet-hairline"
                  {...(on ? { "data-on": "" } : {})}
                  {...(scrub ? { "data-scrub": "", style: { "--i": i - from } as Vars } : {})}
                />
              );
            })}
          </div>
        )}
        <figcaption className="mx-auto mt-8 max-w-quiet-prose text-quiet-body-lg text-pretty text-quiet-ink-secondary">
          {caption}
        </figcaption>
      </figure>
    </div>
  );
}

function TimelineHook({ start, middle, end, className }: TimelineProps) {
  return (
    <div
      className={cn("quiet-hook", className)}
      data-moment="hook-timeline"
    >
      <div className="quiet-hook-stage px-quiet-gutter py-quiet-section text-center">
        <ol role="list" className="mx-auto grid max-w-quiet-content gap-10 text-center">
          <li>
            <p className="text-quiet-body font-semibold text-quiet-study-accent">{start.eyebrow}</p>
            <p className="mt-2 text-quiet-h1 text-balance text-quiet-ink">{start.line}</p>
          </li>
          <li>
            <div aria-hidden="true" className="h-1 overflow-hidden rounded-quiet-full bg-quiet-hairline">
              <div className="quiet-hook-rule h-full origin-left bg-quiet-study-vivid" />
            </div>
            <p className="mt-3 text-quiet-body-sm text-quiet-ink-secondary">{middle.label}</p>
          </li>
          <li>
            <p className="text-quiet-body font-semibold text-quiet-study-accent">{end.eyebrow}</p>
            {/* Ink, like line A (Tommy 2026-11-24, § 13 Q15). Only the wipe is special. */}
            <p className="quiet-hook-line-b mt-2 text-quiet-h1 text-balance text-quiet-ink">{end.line}</p>
          </li>
        </ol>
      </div>
    </div>
  );
}

export function NumberHook(props: NumberHookProps) {
  return props.variant === "count" ? <CountHook {...props} /> : <TimelineHook {...props} />;
}

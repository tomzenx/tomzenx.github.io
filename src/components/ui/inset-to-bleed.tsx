import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * InsetToBleed (DD § 3.23, moment M1). An image opens from an inset to its
 * full frame as it scrolls into view. At ≤734px with `bleed="small"` it
 * breaks out of the gutter and ends edge-to-edge with square corners.
 *
 * Server component, CSS only (`globals.css` → "Iteration 2: moments"). The
 * static style IS the final frame (reduced motion and engines without scroll
 * timelines; JS on/off doesn't matter, it's CSS). Never drive it from script
 * and never wrap it in Reveal (one moment per block).
 *
 * - The radius lives in the clip (`inset(… round r)`), so don't add
 *   `rounded-*` / `overflow-hidden` here: the corners animate with the inset.
 * - No focusable descendants: the clip would cut the focus ring.
 * - At ≥735px a `small` bleed caps at `--quiet-bleed-max` (the 1100 frame)
 *   and centers itself, so the A1 flip stays one token.
 */

interface InsetToBleedProps {
  /** One image or image frame. No links, buttons, or other focusables. */
  children: ReactNode;
  /** `small` (default): edge-to-edge at ≤734px. `none`: stays in the gutter. */
  bleed?: "small" | "none";
  /** Layout only (margins, pointer-events). Merged with `cn()`. */
  className?: string;
}

export function InsetToBleed({ children, bleed = "small", className }: InsetToBleedProps) {
  return (
    <div
      data-moment="inset-to-bleed"
      data-bleed={bleed}
      className={cn(
        "quiet-inset-to-bleed",
        bleed === "small" && "max-quiet-md:-mx-quiet-gutter",
        className,
      )}
    >
      {children}
    </div>
  );
}

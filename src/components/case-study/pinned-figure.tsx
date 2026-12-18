import Image from "next/image";
import type { CSSProperties } from "react";
import { InsetToBleed } from "@/components/ui/inset-to-bleed";
import { cn } from "@/lib/utils";

/**
 * PinnedFigure (DD § 3.25, moments M4 / M5). One screenshot holds the screen
 * while the reader scrolls, and moves to show what the chapter just described.
 * `pan` scrolls a tall capture inside a 16:9 frame; `zoom` pushes into one
 * detail. Counts against the ≤2 image-moment budget; never above the fold,
 * never in the tint band, never wrapped in Reveal, never decorative.
 *
 * Server component, CSS only (`globals.css` → "Iteration 2: moments"). The
 * static style IS the end frame (the one the caption describes). It pins only
 * at ≥1069×700 (the gate is in em: 66.8125em × 43.75em) with motion
 * allowed; below that the frame keeps InsetToBleed's
 * opening (`bleed="none"`) and shows the end frame.
 */

type Vars = CSSProperties & Record<`--${string}`, string | number>;

export type PinnedFigureProps = {
  src: string;
  /** Meaningful alt (writer slot). Required. */
  alt: string;
  /** One sentence (writer slot). Empty or missing → no <figcaption>. */
  caption?: string;
  /** Intrinsic source px: drives the pan math and next/image. */
  width: number;
  height: number;
  effect:
    | { type: "pan" }
    /** `scale` ≤ 1.25 (default 1.15). `origin`: % of the image, the detail's center. */
    | { type: "zoom"; scale?: number; origin: [number, number] };
  /** Canvas-alt plate for white-edged sources. */
  plate?: boolean;
  /** Layout only (margins). */
  className?: string;
};

/** End of the pan: the bottom of the capture meets the bottom of the 16:9 frame. */
function panEnd(width: number, height: number): string {
  const pct = Math.max(0, 1 - 9 / 16 / (height / width)) * 100;
  return `-${pct.toFixed(2)}%`;
}

export function PinnedFigure({
  src,
  alt,
  caption,
  width,
  height,
  effect,
  plate = false,
  className,
}: PinnedFigureProps) {
  const scale = effect.type === "zoom" ? (effect.scale ?? 1.15) : 1;
  if (process.env.NODE_ENV !== "production") {
    if (!alt.trim()) throw new Error("PinnedFigure: `alt` is required (never decorative).");
    if (effect.type === "zoom" && (scale <= 1 || scale > 1.25)) {
      throw new Error(`PinnedFigure: zoom scale must be in (1, 1.25] (got ${scale}).`);
    }
    if (effect.type === "pan" && height / width <= 9 / 16) {
      throw new Error(
        `PinnedFigure: pan needs a capture taller than 16:9 (got ${width}×${height}); use zoom or a plain figure.`,
      );
    }
  }

  const vars: Vars =
    effect.type === "pan"
      ? { "--q-pan": panEnd(width, height) }
      : { "--q-zoom": scale, "--q-origin": `${effect.origin[0]}% ${effect.origin[1]}%` };

  const hasCaption = typeof caption === "string" && caption.trim().length > 0;

  const media =
    effect.type === "pan" ? (
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes="(min-width: 1148px) 1100px, 100vw"
        className="quiet-pin-pan absolute inset-x-0 top-0 h-auto w-full"
      />
    ) : (
      <Image
        src={src}
        alt={alt}
        fill
        // The frame is ≤1100px (max-w-quiet-wide); the end frame is scaled up.
        sizes={`(min-width: 1148px) ${Math.ceil(1100 * scale)}px, ${Math.ceil(100 * scale)}vw`}
        className="quiet-pin-zoom object-cover"
      />
    );

  return (
    <div
      className={cn("quiet-pin my-16", className)}
      data-moment={`pin-${effect.type}`}
      style={vars}
    >
      <figure className="quiet-pin-stage mx-auto max-w-quiet-wide">
        {/* One wrapper for frame + caption: the fit rule sizes both, and the
            caption starts at the frame's (or plate's) left edge. */}
        <div className="quiet-pin-frame" data-plate={plate || undefined}>
          <div className={plate ? "rounded-quiet-lg bg-quiet-canvas-alt p-6 quiet-md:p-12" : undefined}>
            <InsetToBleed bleed="none">
              <div
                className={cn(
                  "relative aspect-video overflow-clip",
                  plate ? "rounded-quiet-md" : "rounded-quiet-md quiet-md:rounded-quiet-lg",
                )}
              >
                {media}
              </div>
            </InsetToBleed>
          </div>
          {hasCaption && (
            <figcaption className="mt-3 max-w-quiet-prose text-quiet-body-sm text-quiet-ink-secondary">
              {caption}
            </figcaption>
          )}
        </div>
      </figure>
    </div>
  );
}

"use client";

import { useCallback, useRef, useState } from "react";
import Image from "next/image";
import { ChevronsLeftRight } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

/**
 * Before/after comparison slider (DD § 3.19).
 * Prop API is frozen (`beforeSrc`, `afterSrc`, `beforeLabel`, `afterLabel`,
 * `alt`): the tabled Flux page uses it. `caption` and `className` are additive.
 */

interface BeforeAfterProps {
  beforeSrc: string;
  afterSrc: string;
  beforeLabel: string;
  afterLabel: string;
  alt: string;
  /** One sentence. Empty or missing → no `<figcaption>`. */
  caption?: string;
  /** Layout overrides only (e.g. `mb-0` at the end of a band), merged onto the figure. */
  className?: string;
}

const clamp = (n: number) => Math.max(0, Math.min(100, n));

// Slider keys (WAI-ARIA slider pattern): 2% per arrow, 10% per page.
const KEY_STEPS: Record<string, (p: number) => number> = {
  ArrowLeft: (p) => p - 2,
  ArrowDown: (p) => p - 2,
  ArrowRight: (p) => p + 2,
  ArrowUp: (p) => p + 2,
  PageDown: (p) => p - 10,
  PageUp: (p) => p + 10,
  Home: () => 0,
  End: () => 100,
};

export function BeforeAfter({
  beforeSrc,
  afterSrc,
  beforeLabel,
  afterLabel,
  alt,
  caption,
  className,
}: BeforeAfterProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);

  const updatePosition = useCallback((clientX: number) => {
    const container = containerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    setPosition(clamp(((clientX - rect.left) / rect.width) * 100));
  }, []);

  const handlePointerDown = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      // Primary button only: right/middle click shouldn't start a drag.
      if (e.button !== 0) return;
      setIsDragging(true);
      updatePosition(e.clientX);
      e.currentTarget.setPointerCapture(e.pointerId);
    },
    [updatePosition],
  );

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (isDragging) updatePosition(e.clientX);
    },
    [isDragging, updatePosition],
  );

  const handlePointerUp = useCallback(() => setIsDragging(false), []);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    const move = KEY_STEPS[e.key];
    if (!move) return;
    e.preventDefault();
    setPosition((p) => clamp(move(p)));
  };

  const rounded = Math.round(position);
  const hasCaption = typeof caption === "string" && caption.trim().length > 0;

  return (
    <Reveal as="figure" className={cn("mx-auto my-16 max-w-quiet-wide", className)}>
      {/* Labels sit outside the image, always visible. */}
      <div className="mb-3 flex justify-between gap-4 text-quiet-body-sm text-quiet-ink-secondary">
        <span>{beforeLabel}</span>
        <span className="text-end">{afterLabel}</span>
      </div>

      <div
        ref={containerRef}
        role="slider"
        tabIndex={0}
        aria-label={`${alt}: comparison slider`}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={rounded}
        aria-valuetext={`${rounded}% ${beforeLabel}, ${100 - rounded}% ${afterLabel}`}
        className="relative aspect-video cursor-col-resize touch-pan-y select-none overflow-hidden rounded-quiet-md quiet-md:rounded-quiet-lg"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onKeyDown={handleKeyDown}
      >
        {/* After image (full, behind) */}
        <Image
          src={afterSrc}
          alt={`${alt} — after`}
          fill
          sizes="(min-width: 1148px) 1100px, 100vw"
          className="object-cover"
          draggable={false}
        />

        {/* Before image (clipped) */}
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}>
          <Image
            src={beforeSrc}
            alt={`${alt} — before`}
            fill
            sizes="(min-width: 1148px) 1100px, 100vw"
            className="object-cover"
            draggable={false}
          />
        </div>

        {/* Divider: canvas line with an ink outline holds ≥3:1 on light and dark screens. */}
        <div
          aria-hidden="true"
          className="absolute inset-y-0 z-10 w-0.5 -translate-x-1/2 bg-quiet-canvas outline-1 outline-quiet-ink"
          style={{ left: `${position}%` }}
        >
          <div className="absolute top-1/2 left-1/2 flex size-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-quiet-full bg-quiet-canvas ring-1 ring-quiet-ink">
            <ChevronsLeftRight aria-hidden="true" size={20} strokeWidth={1.5} className="text-quiet-ink" />
          </div>
        </div>
      </div>

      {hasCaption && (
        <figcaption className="mt-3 max-w-quiet-prose text-quiet-body-sm text-quiet-ink-secondary">
          {caption}
        </figcaption>
      )}
    </Reveal>
  );
}

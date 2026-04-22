"use client";

import { useRef, useState, useCallback } from "react";
import Image from "next/image";

export function BeforeAfter({
  beforeSrc,
  afterSrc,
  beforeLabel,
  afterLabel,
  alt,
}: {
  beforeSrc: string;
  afterSrc: string;
  beforeLabel: string;
  afterLabel: string;
  alt: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);

  const updatePosition = useCallback(
    (clientX: number) => {
      const container = containerRef.current;
      if (!container) return;
      const rect = container.getBoundingClientRect();
      const x = clientX - rect.left;
      const pct = Math.max(0, Math.min(100, (x / rect.width) * 100));
      setPosition(pct);
    },
    []
  );

  const handlePointerDown = useCallback(
    (e: React.PointerEvent) => {
      setIsDragging(true);
      updatePosition(e.clientX);
      (e.target as HTMLElement).setPointerCapture(e.pointerId);
    },
    [updatePosition]
  );

  const handlePointerMove = useCallback(
    (e: React.PointerEvent) => {
      if (!isDragging) return;
      updatePosition(e.clientX);
    },
    [isDragging, updatePosition]
  );

  const handlePointerUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    switch (e.key) {
      case "ArrowLeft":
        e.preventDefault();
        setPosition((p) => Math.max(0, p - 2));
        break;
      case "ArrowRight":
        e.preventDefault();
        setPosition((p) => Math.min(100, p + 2));
        break;
      case "PageDown":
        e.preventDefault();
        setPosition((p) => Math.max(0, p - 10));
        break;
      case "PageUp":
        e.preventDefault();
        setPosition((p) => Math.min(100, p + 10));
        break;
      case "Home":
        e.preventDefault();
        setPosition(0);
        break;
      case "End":
        e.preventDefault();
        setPosition(100);
        break;
    }
  }, []);

  return (
    <div
      ref={containerRef}
      className="group relative aspect-video cursor-col-resize select-none overflow-hidden rounded-lg"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onKeyDown={handleKeyDown}
      role="slider"
      aria-label="Before and after comparison"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(position)}
      tabIndex={0}
    >
      {/* After image (full, behind) */}
      <Image
        src={afterSrc}
        alt={`${alt} — after`}
        fill
        className="object-cover"
        preload
      />

      {/* Before image (clipped) */}
      <div
        className="absolute inset-0"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <Image
          src={beforeSrc}
          alt={`${alt} — before`}
          fill
          className="object-cover"
          priority
        />
      </div>

      {/* Divider line */}
      <div
        className="absolute top-0 bottom-0 z-10 w-px bg-gold"
        style={{ left: `${position}%` }}
      >
        {/* Handle */}
        <div className="absolute top-1/2 left-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-gold bg-dark/80 backdrop-blur-sm">
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M5 3L2 8L5 13"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-gold"
            />
            <path
              d="M11 3L14 8L11 13"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-gold"
            />
          </svg>
        </div>
      </div>

      {/* Labels */}
      <span
        className="absolute bottom-4 left-4 rounded bg-dark/70 px-2.5 py-1 text-[10px] uppercase tracking-[2px] text-text-muted backdrop-blur-sm transition-opacity"
        style={{ opacity: position > 15 ? 1 : 0 }}
      >
        {beforeLabel}
      </span>
      <span
        className="absolute right-4 bottom-4 rounded bg-dark/70 px-2.5 py-1 text-[10px] uppercase tracking-[2px] text-text-muted backdrop-blur-sm transition-opacity"
        style={{ opacity: position < 85 ? 1 : 0 }}
      >
        {afterLabel}
      </span>
    </div>
  );
}

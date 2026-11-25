import type { ReactNode } from "react";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

/**
 * Real numbers only (DD § 3.17). 2–4 items. No boxes, rules, or accent lines.
 * Never inside the tint band (vivid on tint, B5).
 */

export type StatItem = {
  value: string;
  /** Renders on the numeral line with the value ("3 weeks"). */
  unit?: string;
  label: string;
  note?: ReactNode;
};

interface StatListProps {
  items: StatItem[];
  className?: string;
}

export function StatList({ items, className }: StatListProps) {
  return (
    <Reveal
      as="ul"
      role="list"
      className={cn(
        "mx-auto grid max-w-quiet-content grid-cols-2 gap-x-8 gap-y-10",
        items.length === 3 && "quiet-lg:grid-cols-3",
        items.length >= 4 && "quiet-lg:grid-cols-4",
        className,
      )}
    >
      {items.map((item) => (
        <li key={item.label}>
          <p className="text-quiet-h2 tabular-nums text-quiet-study-vivid">
            {item.value}
            {item.unit && <> {item.unit}</>}
          </p>
          <p className="mt-1 text-quiet-body text-quiet-ink">{item.label}</p>
          {item.note && (
            <p className="mt-2 text-quiet-body-sm text-quiet-ink-secondary">{item.note}</p>
          )}
        </li>
      ))}
    </Reveal>
  );
}

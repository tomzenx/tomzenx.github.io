import type { ReactNode } from "react";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

/**
 * Short sets of titled points: goals, constraints, approach, reflections,
 * /about disciplines (DD § 3.15). No icons, no visible numerals. Reveals as one block.
 */

export type PointItem = {
  eyebrow?: string;
  title: string;
  lede?: ReactNode;
  body?: ReactNode;
  meta?: ReactNode;
};

interface PointListProps {
  items: PointItem[];
  layout?: "grid" | "stack";
  /** Grid columns at `quiet-lg:`. One column below 1069px. */
  columns?: 2 | 3 | 4;
  /** Renders <ol>; order is semantic, so there are no visible numerals. */
  ordered?: boolean;
  headingLevel?: "h3" | "h4";
  className?: string;
}

const columnClasses = {
  2: "quiet-lg:grid-cols-2",
  3: "quiet-lg:grid-cols-3",
  4: "quiet-lg:grid-cols-4",
} as const;

export function PointList({
  items,
  layout = "grid",
  columns = 3,
  ordered = false,
  headingLevel = "h3",
  className,
}: PointListProps) {
  const Heading = headingLevel;

  return (
    <Reveal
      as={ordered ? "ol" : "ul"}
      role="list"
      className={cn(
        "mx-auto max-w-quiet-prose",
        layout === "grid"
          ? cn("grid gap-x-8 gap-y-12 quiet-lg:max-w-quiet-content", columnClasses[columns])
          : "flex flex-col gap-8",
        className,
      )}
    >
      {items.map((item, i) => (
        <li
          key={`${i}-${item.title}`}
          className={layout === "stack" ? "border-t border-quiet-hairline pt-6" : undefined}
        >
          {item.eyebrow && (
            <p className="mb-2 text-quiet-body-sm font-semibold text-quiet-ink-secondary">
              {item.eyebrow}
            </p>
          )}
          <Heading className="text-quiet-h4 text-balance text-quiet-ink">{item.title}</Heading>
          {item.lede && (
            <p className="mt-2 text-quiet-body font-semibold text-quiet-ink">{item.lede}</p>
          )}
          {item.body && <p className="mt-2 text-quiet-body text-quiet-ink-secondary">{item.body}</p>}
          {item.meta && (
            <p className="mt-4 text-quiet-body-sm text-quiet-ink-secondary">{item.meta}</p>
          )}
        </li>
      ))}
    </Reveal>
  );
}

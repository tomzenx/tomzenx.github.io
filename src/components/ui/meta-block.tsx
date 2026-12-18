import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Label/value facts: Role, Year, Process, Users, Scope, Platforms (DD § 3.11). */

export type MetaItem = { label: string; value: ReactNode };

interface MetaBlockProps {
  /** Up to 6. Six items make 2 rows of 3 in `row` layout. */
  items: MetaItem[];
  layout?: "row" | "stack";
  className?: string;
}

export function MetaBlock({ items, layout = "row", className }: MetaBlockProps) {
  if (items.length === 0) return null;

  return (
    <dl
      className={cn(
        layout === "row"
          ? "grid gap-x-8 gap-y-6 text-center quiet-md:grid-cols-3"
          : "grid gap-4 text-start",
        className,
      )}
    >
      {items.map((item) => (
        <div key={item.label}>
          <dt className="text-quiet-body-sm text-quiet-ink-secondary">{item.label}</dt>
          <dd className="mt-1 text-quiet-body text-quiet-ink">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}

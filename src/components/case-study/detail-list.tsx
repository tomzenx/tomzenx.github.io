import type { ReactNode } from "react";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

/**
 * Items made of labeled parts: Situation / Decision / Outcome,
 * Challenge / Response, Before / After (DD § 3.16). Labels are data, never
 * hard-coded. Before/After are labelled <dt>s, never strikethrough.
 */

export type DetailPart = { label: string; body: ReactNode };
export type DetailItem = { title?: string; parts: DetailPart[] };

interface DetailListProps {
  items: DetailItem[];
  layout?: "stack" | "grid";
  /** `columns`: parts side by side from `quiet-md:`. */
  partsLayout?: "stack" | "columns";
  className?: string;
}

export function DetailList({
  items,
  layout = "stack",
  partsLayout = "stack",
  className,
}: DetailListProps) {
  return (
    <Reveal
      as="ul"
      role="list"
      className={cn(
        "mx-auto max-w-quiet-prose",
        layout === "grid"
          ? "grid gap-8 quiet-lg:max-w-quiet-content quiet-lg:grid-cols-3"
          : "flex flex-col gap-12",
        className,
      )}
    >
      {items.map((item, i) => (
        <li
          key={`${i}-${item.title ?? ""}`}
          className={layout === "stack" ? "border-t border-quiet-hairline pt-8" : undefined}
        >
          {item.title && (
            <h3 className="text-quiet-h4 text-balance text-quiet-ink">{item.title}</h3>
          )}
          <dl
            className={cn(
              "grid gap-4",
              item.title && "mt-4",
              partsLayout === "columns" && "quiet-md:grid-cols-2 quiet-md:gap-8",
            )}
          >
            {item.parts.map((part) => (
              <div key={part.label}>
                <dt className="text-quiet-body-sm font-semibold text-quiet-ink-secondary">
                  {part.label}
                </dt>
                <dd className="mt-1 text-quiet-body text-quiet-ink">{part.body}</dd>
              </div>
            ))}
          </dl>
        </li>
      ))}
    </Reveal>
  );
}

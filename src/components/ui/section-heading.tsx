import type { ReactNode } from "react";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

/**
 * Chapter heading (DD § 3.12). Renders inside the page's
 * `<section aria-labelledby={id}>`; the section element is the page's job.
 * The next block starts `mt-12`.
 */

interface SectionHeadingProps {
  /** Slug for deep links and AI readability. Also the section's aria-labelledby target. */
  id: string;
  title: ReactNode;
  as?: "h2" | "h3";
  /** Topic label for chapters whose heading doesn't name the topic. Sentence case. */
  eyebrow?: string;
  intro?: ReactNode;
  align?: "start" | "center";
  className?: string;
}

export function SectionHeading({
  id,
  title,
  as = "h2",
  eyebrow,
  intro,
  align = "start",
  className,
}: SectionHeadingProps) {
  const Heading = as;

  return (
    <Reveal
      as="div"
      className={cn(
        "mx-auto max-w-quiet-prose",
        align === "center" ? "text-center" : "text-start",
        className,
      )}
    >
      <hgroup>
        {eyebrow && (
          <p className="mb-2 text-quiet-body font-semibold text-quiet-ink-secondary">{eyebrow}</p>
        )}
        <Heading
          id={id}
          className={cn(
            "text-balance text-quiet-ink",
            as === "h2" ? "text-quiet-h2" : "text-quiet-h3",
          )}
        >
          {title}
        </Heading>
        {intro && <p className="mt-4 text-quiet-body-lg text-quiet-ink-secondary">{intro}</p>}
      </hgroup>
    </Reveal>
  );
}

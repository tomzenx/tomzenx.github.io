import Link from "next/link";
import { TextLink } from "@/components/ui/text-link";
import { projects, type Project } from "@/lib/data";
import { cn } from "@/lib/utils";

/**
 * Previous / Next between listed case studies, plus "View all work"
 * (DD § 3.21). Renders outside the <article>, inside <main>. Never revealed.
 *
 * - 2 studies: only "Next ›" to the other study (Previous would be the same page),
 *   centered in one column on the same axis as "View all work ›".
 * - ≥3 studies: Previous + Next, wrapping around `projects` order.
 * - `currentSlug` not listed (e.g. the tabled Flux page): renders nothing.
 */

function PagerLink({
  project,
  direction,
  centered = false,
}: {
  project: Project;
  direction: "previous" | "next";
  /** Lone link (no Previous): centered instead of end-aligned in column 2. */
  centered?: boolean;
}) {
  const isNext = direction === "next";
  return (
    <Link
      href={project.href}
      className={cn(
        "group flex min-h-11 flex-col",
        centered
          ? "items-center justify-self-center text-center"
          : isNext && "quiet-md:col-start-2 quiet-md:items-end quiet-md:text-end",
      )}
    >
      <span className="text-quiet-body-sm text-quiet-ink-secondary">
        {!isNext && (
          <span aria-hidden="true" className="inline-block pe-1">
            ‹
          </span>
        )}
        {isNext ? "Next" : "Previous"}
        {isNext && (
          <span aria-hidden="true" className="inline-block ps-1">
            ›
          </span>
        )}
      </span>
      <span className="mt-1 text-quiet-h4 text-balance text-quiet-link decoration-1 underline-offset-4 group-hover:underline">
        {project.title}
      </span>
    </Link>
  );
}

export function CaseStudyPager({ currentSlug }: { currentSlug: string }) {
  const index = projects.findIndex((p) => p.slug === currentSlug);
  if (index === -1 || projects.length < 2) return null;

  const count = projects.length;
  const next = projects[(index + 1) % count];
  const previous = count >= 3 ? projects[(index - 1 + count) % count] : null;

  return (
    <nav
      aria-label="More case studies"
      className="mx-auto max-w-quiet-content border-t border-quiet-hairline px-quiet-gutter py-quiet-section"
    >
      <div className={cn("grid gap-8", previous && "quiet-md:grid-cols-2")}>
        {previous && <PagerLink project={previous} direction="previous" />}
        <PagerLink project={next} direction="next" centered={!previous} />
      </div>
      <p className="mt-12 text-center text-quiet-body">
        <TextLink href="/#work" variant="standalone" chevron className="leading-11">
          View all work
        </TextLink>
      </p>
    </nav>
  );
}

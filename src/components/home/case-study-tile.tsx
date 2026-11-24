import Image from "next/image";
import type { ReactNode } from "react";
import { Reveal } from "@/components/ui/reveal";
import { TextLink } from "@/components/ui/text-link";
import { cn } from "@/lib/utils";

/**
 * One case study on the homepage (DD § 3.8). The whole tile is one link
 * (stretched CTA) and one reveal. The stretched `::after` lives inside the
 * revealed <article>, never across it (containing-block rule, DD § 3.4).
 */

interface CaseStudyTileProps {
  eyebrow: string;
  title: string;
  summary: string;
  meta?: string;
  href: string;
  image: { src: string; alt: string };
  surface?: "canvas" | "canvas-alt";
  /** Tile 1: above the fold, LCP. Plain <article> (no Reveal) and a preloaded image. */
  priority?: boolean;
}

const surfaceClasses = {
  canvas: "bg-quiet-canvas",
  "canvas-alt": "bg-quiet-canvas-alt",
} as const;

export function CaseStudyTile({
  eyebrow,
  title,
  summary,
  meta,
  href,
  image,
  surface = "canvas",
  priority = false,
}: CaseStudyTileProps) {
  const className = cn(
    "group relative px-quiet-gutter pt-quiet-section pb-10 text-center quiet-md:pb-16",
    surfaceClasses[surface],
  );

  const content: ReactNode = (
    <>
      <div className="mx-auto max-w-quiet-headline">
        <p className="text-quiet-body font-semibold text-quiet-ink-secondary">{eyebrow}</p>
        <h3 className="mt-2 text-quiet-h1 text-balance text-quiet-ink">{title}</h3>
        <p className="mt-3 text-quiet-body-lg text-pretty text-quiet-ink">{summary}</p>
        {meta && <p className="mt-2 text-quiet-body-sm text-quiet-ink-secondary">{meta}</p>}
        <p className="mt-5 text-quiet-body-lg">
          <TextLink
            href={href}
            variant="standalone"
            chevron
            className="group-hover:underline group-focus-within:underline after:absolute after:inset-0"
          >
            {/* The name comes from one sr-only text node, not visible + sr-only
                fragments: Chrome inserts a space at the absolutely-positioned
                span boundary ("View case study : …"). Visible text is a prefix
                of the name, so label-in-name (WCAG 2.5.3) holds. */}
            <span aria-hidden="true">View case study</span>
            <span className="sr-only">{`View case study: ${title}`}</span>
          </TextLink>
        </p>
      </div>

      {/* pointer-events-none: the hover scale makes the image paint above the
          stretched ::after, which would otherwise swallow clicks on the image. */}
      <div className="pointer-events-none mx-auto mt-12 max-w-quiet-wide overflow-hidden rounded-quiet-md quiet-md:rounded-quiet-lg">
        <Image
          src={image.src}
          alt={image.alt}
          width={1920}
          height={1080}
          sizes="(min-width: 1148px) 1100px, 100vw"
          className="h-auto w-full transition-transform duration-600 ease-quiet-out motion-safe:group-hover:scale-102"
          {...(priority ? { preload: true, fetchPriority: "high" as const } : {})}
        />
      </div>
    </>
  );

  // The branch depends on a prop, so server and client render the same tree.
  if (priority) {
    return <article className={className}>{content}</article>;
  }
  return (
    <Reveal as="article" className={className}>
      {content}
    </Reveal>
  );
}

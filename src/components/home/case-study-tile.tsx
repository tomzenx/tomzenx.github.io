import Image from "next/image";
import { InsetToBleed } from "@/components/ui/inset-to-bleed";
import { TextLink } from "@/components/ui/text-link";
import { cn } from "@/lib/utils";
import type { Project } from "@/lib/data";

/**
 * One case study on the homepage (DD § 3.8, Iteration 2 amendment). The whole
 * tile is one link (stretched CTA). No Reveal: the image's InsetToBleed scrub
 * (M1) is the tile's one moment, and the tile text is static.
 *
 * `study` scopes the identity accent (`data-study` on the <article>); only the
 * eyebrow reads it. The CTA stays `quiet-link`, the title stays ink.
 */

interface CaseStudyTileProps {
  eyebrow: string;
  title: string;
  summary: string;
  meta?: string;
  href: string;
  image: { src: string; alt: string };
  surface?: "canvas" | "canvas-alt";
  /** Study-accent scope (`Project.study`). Rendered as `data-study` on the <article>. */
  study?: Project["study"];
  /** Tile 1: above the fold, LCP. Preloads the image (affects the image only). */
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
  study,
  priority = false,
}: CaseStudyTileProps) {
  return (
    <article
      data-study={study}
      className={cn(
        "group relative px-quiet-gutter pt-quiet-section pb-10 text-center quiet-md:pb-16",
        surfaceClasses[surface],
      )}
    >
      <div className="mx-auto max-w-quiet-headline">
        <p className="text-quiet-body font-semibold text-quiet-study-accent">{eyebrow}</p>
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
          stretched ::after, which would otherwise swallow clicks on the image.
          Width cap (--quiet-bleed-max), centering, and radius live in the
          primitive; at ≤734px it ends edge-to-edge. */}
      <InsetToBleed bleed="small" className="pointer-events-none mt-12">
        <Image
          src={image.src}
          alt={image.alt}
          width={1920}
          height={1080}
          sizes="(min-width: 1148px) 1100px, 100vw"
          className="h-auto w-full transition-transform duration-600 ease-quiet-out motion-safe:group-hover:scale-102"
          {...(priority ? { preload: true, fetchPriority: "high" as const } : {})}
        />
      </InsetToBleed>
    </article>
  );
}

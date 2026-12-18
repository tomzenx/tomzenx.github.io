import Image from "next/image";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

/** An image with an optional one-sentence caption (DD § 3.14). */

type FigureWidth = "prose" | "content" | "wide";

const widthClasses: Record<FigureWidth, string> = {
  prose: "max-w-quiet-prose",
  content: "max-w-quiet-content",
  wide: "max-w-quiet-wide",
};

const widthSizes: Record<FigureWidth, string> = {
  prose: "(min-width: 740px) 692px, 100vw",
  content: "(min-width: 1028px) 980px, 100vw",
  wide: "(min-width: 1148px) 1100px, 100vw",
};

type FigureAlt =
  /** Meaningful image: `alt` is required and must describe it. */
  | { alt: string; decorative?: false }
  /** Decorative image: `alt` is forced to "". */
  | { alt?: ""; decorative: true };

type FigureProps = FigureAlt & {
  src: string;
  /** One sentence. Empty or missing → no `<figcaption>`. */
  caption?: string;
  width?: FigureWidth;
  /** 4/5 is for the /about portrait only. */
  ratio?: "16/9" | "4/5";
  /** Canvas-alt plate so a white screenshot's edge reads. */
  plate?: boolean;
  /** Hero image: preloads and never reveals. */
  priority?: boolean;
  /** Layout overrides only (e.g. margins inside PageHero). */
  className?: string;
};

export function Figure({
  src,
  alt,
  decorative,
  caption,
  width = "wide",
  ratio = "16/9",
  plate = false,
  priority = false,
  className,
}: FigureProps) {
  const rounded = width === "prose" ? "rounded-quiet-md" : "rounded-quiet-md quiet-md:rounded-quiet-lg";
  const hasCaption = typeof caption === "string" && caption.trim().length > 0;

  const media = (
    <div
      className={cn(
        "relative overflow-hidden",
        ratio === "4/5" ? "aspect-4/5" : "aspect-video",
        plate ? "rounded-quiet-md" : rounded,
      )}
    >
      <Image
        src={src}
        alt={decorative ? "" : (alt ?? "")}
        fill
        sizes={widthSizes[width]}
        className="object-cover"
        {...(priority ? { preload: true, fetchPriority: "high" as const } : {})}
      />
    </div>
  );

  const children = (
    <>
      {plate ? (
        <div className="rounded-quiet-lg bg-quiet-canvas-alt p-6 quiet-md:p-12">{media}</div>
      ) : (
        media
      )}
      {hasCaption && (
        <figcaption className="mt-3 max-w-quiet-prose text-quiet-body-sm text-quiet-ink-secondary">
          {caption}
        </figcaption>
      )}
    </>
  );

  const classes = cn("mx-auto my-16", widthClasses[width], className);

  // The branch depends on a prop, so server and client render the same tree.
  if (priority) {
    return <figure className={classes}>{children}</figure>;
  }
  return (
    <Reveal as="figure" className={classes}>
      {children}
    </Reveal>
  );
}

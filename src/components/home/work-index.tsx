import { CaseStudyTile } from "@/components/home/case-study-tile";
import { projects } from "@/lib/data";

/**
 * Selected work (DD § 3.8, § 4). One full-width tile per listed case study, in
 * `projects` order, at equal weight. This section only composes: anatomy,
 * stretched link, and hover belong to the tile.
 *
 * - Surfaces alternate from canvas-alt. With an even tile count the last is
 *   canvas, which keeps testimonials (canvas-alt) distinct; an odd count needs
 *   a designer call.
 * - Tile 1 is the LCP: plain <article>, preloaded image.
 * - No tile uses Reveal: each image's InsetToBleed (M1) is the tile's one moment.
 * - The H2 stays sr-only: the outline is h1 (intro) → h2 → h3 per tile.
 */
export function WorkIndex() {
  return (
    <section id="work" aria-labelledby="work-heading" className="scroll-mt-quiet-nav">
      <h2 id="work-heading" className="sr-only">
        Selected work
      </h2>
      {projects.map((p, i) => (
        <CaseStudyTile
          key={p.slug}
          study={p.study}
          eyebrow={p.eyebrow}
          title={p.title}
          summary={p.summary}
          meta={p.meta}
          href={p.href}
          image={{ src: p.image, alt: p.alt }}
          surface={i % 2 === 0 ? "canvas-alt" : "canvas"}
          priority={i === 0}
        />
      ))}
    </section>
  );
}

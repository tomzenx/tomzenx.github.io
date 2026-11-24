// SHELL — owned by home-work after dispatch

import { CaseStudyTile } from "@/components/home/case-study-tile";
import { projects } from "@/lib/data";

/** Selected work: one tile per listed case study, in `projects` order (DD § 3.8). */
export function WorkIndex() {
  return (
    <section id="work" aria-labelledby="work-heading" className="scroll-mt-quiet-nav">
      <h2 id="work-heading" className="sr-only">
        Selected work
      </h2>
      {projects.map((p) => (
        <CaseStudyTile
          key={p.slug}
          eyebrow={p.eyebrow}
          title={p.title}
          summary={p.summary}
          meta={p.meta}
          href={p.href}
          image={{ src: p.image, alt: p.alt }}
        />
      ))}
    </section>
  );
}

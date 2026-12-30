import Image from "next/image";
import { Reveal } from "@/components/ui/reveal";
import { TextLink } from "@/components/ui/text-link";
import { projects } from "@/lib/data";

/**
 * Selected work: one full-width row of case-study cards (three across from
 * quiet-lg, stacked below). Each card is a soft color block in its study's
 * palette color (`data-study` scope) holding only the study image; the text
 * sits below it on the section canvas (white, no band). The whole card is one link (stretched
 * from the CTA).
 *
 * The H2 is a visible, centered section title: the outline is h1 (intro) → h2 → h3 per card.
 */
export function WorkIndex() {
  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="scroll-mt-quiet-nav bg-quiet-canvas px-quiet-gutter py-quiet-section"
    >
      <h2 id="work-heading" className="mb-12 text-center text-quiet-h2 text-quiet-ink">
        Case Studies
      </h2>
      <ul role="list" className="grid gap-x-5 gap-y-12 quiet-lg:grid-cols-3">
        {projects.map((p, i) => (
          <li key={p.slug}>
            <Reveal as="div" delay={i * 0.14} className="h-full">
              <article data-study={p.study} className="relative flex h-full flex-col">
                <div className="rounded-quiet-lg bg-quiet-study-field p-6 quiet-md:p-8">
                  <div className="relative aspect-video w-full overflow-hidden rounded-quiet-md bg-quiet-canvas">
                    <Image
                      src={p.image}
                      alt={p.alt}
                      fill
                      sizes="(min-width: 1024px) 30vw, 90vw"
                      className="object-cover"
                      {...(i === 0 ? { preload: true, fetchPriority: "high" as const } : {})}
                    />
                  </div>
                </div>
                <p className="mt-6 text-quiet-body font-semibold text-quiet-ink-secondary">
                  {p.eyebrow}
                </p>
                <h3 className="mt-2 text-quiet-h3 text-balance text-quiet-ink">{p.title}</h3>
                <p className="mt-3 text-quiet-body text-pretty text-quiet-ink">{p.summary}</p>
                <p className="mt-2 text-quiet-body-sm text-quiet-ink-secondary">{p.meta}</p>
                <p className="mt-5 text-quiet-body-lg">
                  <TextLink
                    href={p.href}
                    variant="standalone"
                    chevron
                    className="after:absolute after:inset-0 after:rounded-quiet-lg"
                  >
                    <span aria-hidden="true">View case study</span>
                    <span className="sr-only">{`View case study: ${p.title}`}</span>
                  </TextLink>
                </p>
              </article>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}

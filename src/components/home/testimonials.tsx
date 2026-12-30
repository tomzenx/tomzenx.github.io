import Image from "next/image";
import { Reveal } from "@/components/ui/reveal";
import { quoteText, testimonials } from "@/lib/data";

/** Featured voices in data order (P2: Jessica Lin, Tim Delisle, Kate Naron). */
const voices = testimonials.filter((t) => t.featured);

/** Stagger between cards, in seconds (0 / 80 / 160ms). */
const STAGGER = 0.14;

/** 2px card borders cycle through the palette. */
const borders = ["border-quiet-g-blue", "border-quiet-g-red", "border-quiet-g-yellow"] as const;

/**
 * Testimonials band (DD § 3.9; surface per project-spec § 4.3: canvas-alt
 * band, canvas cards). Server component; Reveal is the only client leaf.
 * Quotes render verbatim from `quoteText()`; the curly doubles are added here.
 */
export function Testimonials() {
  // Never render an empty list or an orphan heading.
  if (voices.length === 0) return null;

  return (
    <section
      aria-labelledby="testimonials-heading"
      className="bg-quiet-canvas-alt px-quiet-gutter py-quiet-section"
    >
      <h2
        id="testimonials-heading"
        className="text-center text-quiet-h3 text-balance text-quiet-ink"
      >
        Don’t take my word for it
      </h2>
      <ul
        role="list"
        className="mx-auto mt-12 grid max-w-quiet-prose gap-6 quiet-lg:max-w-quiet-wide quiet-lg:grid-cols-3"
      >
        {voices.map((t, i) => (
          <li key={t.name}>
            <Reveal
              as="figure"
              delay={i * STAGGER}
              className={`flex h-full flex-col rounded-quiet-lg border-2 bg-quiet-canvas p-8 ${borders[i % borders.length]}`}
            >
              <blockquote className="flex-1 text-quiet-body text-quiet-ink">
                <p>&ldquo;{quoteText(t)}&rdquo;</p>
              </blockquote>
              <figcaption className="mt-8 flex items-center gap-3">
                <Image
                  src={t.avatar}
                  alt=""
                  width={40}
                  height={40}
                  className="size-10 shrink-0 rounded-quiet-full object-cover"
                />
                <span>
                  <span className="block text-quiet-body-sm font-semibold text-quiet-ink">
                    {t.name}
                  </span>
                  <span className="block text-quiet-body-sm text-quiet-ink-secondary">
                    {t.role}
                  </span>
                </span>
              </figcaption>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}

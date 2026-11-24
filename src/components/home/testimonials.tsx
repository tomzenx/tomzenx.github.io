// SHELL — owned by home-testimonials after dispatch

/**
 * Testimonials band (DD § 3.9; surface per project-spec § 4.3: canvas-alt
 * band, canvas cards). The list is filled by home-testimonials.
 */
export function Testimonials() {
  return (
    <section
      aria-labelledby="testimonials-heading"
      className="bg-quiet-canvas-alt px-quiet-gutter py-quiet-section"
    >
      <h2 id="testimonials-heading" className="text-center text-quiet-h3 text-quiet-ink">
        In their words
      </h2>
      <ul role="list" className="mx-auto mt-12 grid max-w-quiet-wide gap-6 quiet-lg:grid-cols-3" />
    </section>
  );
}

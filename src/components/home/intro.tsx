/**
 * Homepage intro (DD § 3.7). First viewport and LCP, so never revealed.
 * Big, bold system-face headline; the subline sits under it in secondary ink.
 */
export function Intro() {
  return (
    <section className="bg-quiet-canvas px-quiet-gutter pt-quiet-page-top pb-quiet-section text-center">
      <div className="mx-auto max-w-quiet-wide">
        <h1 className="text-[clamp(3.25rem,10.5vw,9rem)] font-bold leading-[0.98] tracking-[-0.04em] text-balance text-quiet-ink">
          Hey, I’m Tommy.
        </h1>
        <p className="mx-auto mt-6 max-w-[26ch] text-[clamp(1.5rem,3.2vw,2.5rem)] font-semibold leading-[1.15] tracking-[-0.015em] text-balance text-quiet-ink-secondary quiet-md:max-w-none">
          I build agentic experiences for the people on the other end.
        </p>
      </div>
    </section>
  );
}

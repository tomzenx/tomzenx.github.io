import { ScrollCue } from "@/components/home/scroll-cue";

/**
 * Homepage intro (DD § 3.7). First viewport and LCP, so never revealed.
 * Big, bold system-face headline; the subline sits under it in secondary ink.
 */
export function Intro() {
  return (
    <section className="relative overflow-hidden bg-quiet-canvas px-quiet-gutter pt-quiet-page-top pb-quiet-section text-center">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-radial-[ellipse_55%_45%_at_30%_40%] from-quiet-link/15 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-radial-[ellipse_50%_40%_at_72%_62%] from-quiet-link/10 to-transparent"
      />
      <div className="relative mx-auto max-w-quiet-wide py-10 quiet-md:py-16">
        <h1 className="text-[clamp(3.25rem,10.5vw,9rem)] font-bold leading-[0.98] tracking-[-0.04em] text-balance text-quiet-ink">
          Hey, I’m Tommy.
        </h1>
        <p className="mx-auto mt-10 max-w-[26ch] text-[clamp(1.5rem,3.2vw,2.5rem)] font-semibold leading-[1.15] tracking-[-0.015em] text-balance text-quiet-ink-secondary quiet-md:max-w-none">
          Dallas-based product designer with 20+ years of experience.
        </p>
        <p className="mt-6 text-quiet-body-lg text-quiet-ink">
          Currently designing AI-powered employee experiences at Cisco.
        </p>
        <ScrollCue />
      </div>
    </section>
  );
}

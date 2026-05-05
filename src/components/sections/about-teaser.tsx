"use client";

import { Reveal } from "@/components/ui/reveal";

export function AboutTeaser() {
  return (
    <section
      id="about"
      className="bg-cream py-[120px] max-[900px]:py-20 max-[600px]:py-16 max-[600px]:px-5"
    >
      <div className="mx-auto max-w-[1200px] px-12 max-[900px]:px-6">
        <Reveal
          direction="left"
          className="mb-16 flex items-center gap-4 text-[10px] uppercase tracking-[4px] text-gold-label"
        >
          Chapter 04 — About
          <span className="h-px flex-1 bg-gold-light" />
        </Reveal>

        <div className="max-w-[720px]">
          <Reveal
            as="h2"
            className="mb-10 font-serif text-[length:var(--font-size-about-hed)] font-bold leading-none tracking-[var(--tracking-section)]"
          >
            I design for{" "}
            <em className="font-normal italic text-gold-muted">
              the hard stuff.
            </em>
          </Reveal>

          <Reveal
            as="p"
            delay={0.1}
            className="mb-3.5 text-[15px] leading-[1.85] text-text-body"
          >
            For six years I&apos;ve led design for People, Policy, and Purpose
            platforms serving 80,000+ employees across 96 countries —
            navigating complexity, stakeholder pressure, and tight timelines
            without losing sight of the person on the other end.
          </Reveal>
          <Reveal
            as="p"
            delay={0.2}
            className="mb-3.5 text-[15px] leading-[1.85] text-text-body"
          >
            Alongside Cisco, I&apos;ve partnered with founders and VC-backed
            teams at every stage: zero-to-one product design, pitch and
            investor materials, design system foundations, and launch-ready
            experiences shipped on startup timelines.
          </Reveal>

          <Reveal delay={0.3} className="mt-10">
            <a
              href="/about"
              className="relative inline-flex items-center gap-2.5 overflow-hidden bg-gold px-8 py-4 text-[11px] font-semibold uppercase tracking-[2px] text-dark no-underline transition-transform duration-200 hover:-translate-y-0.5"
            >
              Read full bio →
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import { Reveal } from "@/components/ui/reveal";
import { disciplines } from "@/lib/data";

function DisciplineCard({
  discipline,
}: {
  discipline: (typeof disciplines)[number];
}) {
  return (
    <motion.div
      className="group relative overflow-hidden bg-cream p-7 px-[22px] transition-colors duration-300 hover:bg-cream-warm"
      whileHover="hover"
    >
      <div className="mb-2.5 font-serif text-[10px] tracking-[2px] text-text-disc-num">
        {discipline.num}
      </div>
      <div className="mb-1.5 text-[13px] font-semibold tracking-[-0.3px]">
        {discipline.name}
      </div>
      <div className="text-xs leading-[1.55] text-text-muted">
        {discipline.desc}
      </div>
      {/* Gold underline sweep */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-0.5 bg-gold"
        initial={{ scaleX: 0 }}
        variants={{ hover: { scaleX: 1 } }}
        transition={{ type: "spring", stiffness: 200, damping: 20 }}
        style={{ originX: 0 }}
      />
    </motion.div>
  );
}

export function About() {
  return (
    <section id="about" className="bg-cream py-[120px] max-[900px]:py-20 max-[600px]:py-16 max-[600px]:px-5">
      <div className="mx-auto max-w-[1200px] px-12 max-[900px]:px-6">
        <Reveal direction="left" className="mb-16 flex items-center gap-4 text-[10px] uppercase tracking-[4px] text-gold-label">
          Chapter 04 — About
          <span className="h-px flex-1 bg-gold-light" />
        </Reveal>

        <div className="grid grid-cols-2 gap-[100px] items-start max-[900px]:grid-cols-1 max-[900px]:gap-14">
          {/* Left: bio */}
          <div>
            <Reveal
              as="h2"
              className="mb-8 font-serif text-[length:var(--font-size-about-hed)] font-bold leading-none tracking-[var(--tracking-section)]"
            >
              I design for{" "}
              <em className="font-normal italic text-gold-muted">the hard stuff.</em>
            </Reveal>

            <Reveal as="p" delay={0.1} className="mb-3.5 text-[15px] leading-[1.85] text-text-body">
              Thirteen years at Cisco — starting in graphic, presentation, and
              email design before stepping fully into product design six years
              ago. That foundation in communication design shapes everything: I
              think about how things look and how they land.
            </Reveal>
            <Reveal as="p" delay={0.2} className="mb-3.5 text-[15px] leading-[1.85] text-text-body">
              Over those six years I&apos;ve led design for People, Policy, and
              Purpose platforms serving 80,000+ employees across 96 countries —
              navigating complexity, stakeholder pressure, and tight timelines
              without losing sight of the person on the other end.
            </Reveal>
            <Reveal as="p" delay={0.3} className="mb-3.5 text-[15px] leading-[1.85] text-text-body">
              Alongside Cisco, I&apos;ve partnered with founders and VC-backed teams
              at every stage: zero-to-one product design, pitch and investor
              materials, design system foundations, and launch-ready experiences
              built to move fast and hold up under scrutiny.
            </Reveal>
            <Reveal as="p" delay={0.4} className="mb-3.5 text-[15px] leading-[1.85] text-text-body">
              I think in systems and tell stories — and I know the difference
              between a pretty deck and one that closes a round.
            </Reveal>

            <Reveal delay={0.5} className="mt-10 flex flex-wrap gap-3 max-[600px]:flex-col">
              <a
                href="mailto:tomzenx@gmail.com"
                className="relative inline-flex items-center gap-2.5 overflow-hidden bg-gold px-8 py-4 text-[11px] font-semibold uppercase tracking-[2px] text-dark no-underline transition-transform duration-200 hover:-translate-y-0.5"
              >
                Say Hello →
              </a>
              <a
                href="https://linkedin.com/in/tomzenx"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 border border-gold-light px-8 py-4 text-[11px] font-medium uppercase tracking-[2px] text-gold-muted no-underline transition-all duration-300 hover:border-gold-muted hover:-translate-y-0.5 max-[600px]:justify-center max-[600px]:text-center"
              >
                LinkedIn
              </a>
              <a
                href="/assets/tommy-resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 border border-gold-light px-8 py-4 text-[11px] font-medium uppercase tracking-[2px] text-gold-muted no-underline transition-all duration-300 hover:border-gold-muted hover:-translate-y-0.5 max-[600px]:justify-center max-[600px]:text-center"
              >
                Resume ↓
              </a>
            </Reveal>
          </div>

          {/* Right: disciplines */}
          <Reveal direction="scale" delay={0.2}>
            <div className="grid grid-cols-2 gap-px bg-gold-light max-[900px]:grid-cols-1">
              {disciplines.map((d) => (
                <DisciplineCard key={d.num} discipline={d} />
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

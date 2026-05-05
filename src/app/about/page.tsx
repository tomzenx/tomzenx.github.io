import type { Metadata } from "next";
import { Nav } from "@/components/layout/nav";
import { Footer } from "@/components/layout/footer";
import { Reveal } from "@/components/ui/reveal";
import { Disciplines } from "@/components/sections/disciplines";

export const metadata: Metadata = {
  title: "About — Tommy Truong",
  description:
    "Product Designer with 13 years at Cisco — leading design for People, Policy, and Purpose platforms used by 80,000 employees across 96 countries. Side work: zero-to-one product, pitch decks, and design systems for founders and VC-backed teams.",
};

export default function AboutPage() {
  return (
    <>
      <Nav />
      <main id="main-content">
        {/* Hero */}
        <section className="bg-dark-hero pt-[140px] pb-[100px] text-cream max-[900px]:pt-[120px] max-[900px]:pb-20 max-[600px]:px-5 max-[600px]:pt-[100px] max-[600px]:pb-16">
          <div className="mx-auto max-w-[1200px] px-12 max-[900px]:px-6">
            <Reveal
              direction="left"
              className="mb-12 flex items-center gap-4 text-[10px] uppercase tracking-[4px] text-gold-label"
            >
              About
              <span className="h-px flex-1 bg-gold-light/30" />
            </Reveal>
            <Reveal
              as="h1"
              delay={0.1}
              className="max-w-[900px] font-serif text-[length:var(--font-size-hero)] font-bold leading-[1.05] tracking-[-2px] max-[900px]:tracking-[-1.5px] max-[600px]:tracking-[-1px]"
            >
              I design for{" "}
              <em className="font-normal italic text-gold">the hard stuff.</em>
            </Reveal>
          </div>
        </section>

        {/* Bio */}
        <section className="bg-cream py-[120px] max-[900px]:py-20 max-[600px]:py-16 max-[600px]:px-5">
          <div className="mx-auto max-w-[1200px] px-12 max-[900px]:px-6">
            <div className="grid grid-cols-[1.4fr_1fr] items-start gap-[80px] max-[900px]:grid-cols-1 max-[900px]:gap-12">
              <div className="max-w-[640px]">
                <Reveal
                  as="p"
                  delay={0.1}
                  className="mb-3.5 text-[15px] leading-[1.85] text-text-body"
                >
                  Thirteen years at Cisco — starting in graphic, presentation,
                  and email design before stepping fully into product design six
                  years ago. That foundation in communication design shapes
                  everything: I think about how things look and how they land.
                </Reveal>
                <Reveal
                  as="p"
                  delay={0.15}
                  className="mb-3.5 text-[15px] leading-[1.85] text-text-body"
                >
                  Over those six years I&apos;ve led design for People, Policy,
                  and Purpose platforms serving 80,000+ employees across 96
                  countries — navigating complexity, stakeholder pressure, and
                  tight timelines without losing sight of the person on the
                  other end.
                </Reveal>
                <Reveal
                  as="p"
                  delay={0.2}
                  className="mb-3.5 text-[15px] leading-[1.85] text-text-body"
                >
                  Alongside Cisco, I&apos;ve partnered with founders and
                  VC-backed teams at every stage: zero-to-one product design,
                  pitch and investor materials, design system foundations, and
                  launch-ready experiences shipped on startup timelines.
                </Reveal>
                <Reveal
                  as="p"
                  delay={0.25}
                  className="mb-3.5 text-[15px] leading-[1.85] text-text-body"
                >
                  I think in systems and tell stories — turning what founders
                  see in their heads into something a room can read.
                </Reveal>
              </div>

              <Reveal direction="scale" delay={0.2}>
                <div className="relative flex aspect-[4/5] w-full items-center justify-center overflow-hidden border border-gold-light/40 bg-cream-warm">
                  <span className="text-[10px] uppercase tracking-[3px] text-text-muted">
                    Portrait
                  </span>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        <Disciplines />

        {/* CTA */}
        <section className="bg-cream py-[100px] max-[900px]:py-16 max-[600px]:py-12 max-[600px]:px-5">
          <div className="mx-auto max-w-[1200px] px-12 max-[900px]:px-6">
            <Reveal direction="scale">
              <div className="flex flex-wrap items-center justify-between gap-8 max-[900px]:flex-col max-[900px]:items-start">
                <h2 className="font-serif text-[length:var(--font-size-about-hed)] font-bold leading-[1.1] tracking-[-1.5px] text-dark max-[600px]:tracking-[-1px]">
                  Let&apos;s build{" "}
                  <em className="font-normal italic text-gold-muted">
                    something.
                  </em>
                </h2>
                <div className="flex flex-wrap gap-3 max-[600px]:w-full max-[600px]:flex-col">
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
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

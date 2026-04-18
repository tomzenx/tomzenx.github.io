"use client";

import Image from "next/image";
import { Reveal } from "@/components/ui/reveal";
import { InfiniteSlider } from "@/components/ui/infinite-slider";
import { clients } from "@/lib/data";

export function Clients() {
  return (
    <section className="overflow-hidden bg-dark-hero py-[100px] text-cream">
      <div className="mx-auto mb-[72px] max-w-[1200px] px-12 max-[900px]:px-0 max-[600px]:px-5">
        <Reveal direction="left" className="mb-16 flex items-center gap-4 text-[10px] uppercase tracking-[4px] text-gold">
          Chapter 03 — Clients
          <span className="h-px flex-1 bg-dark-card" />
        </Reveal>

        <Reveal
          as="h2"
          className="mb-3.5 font-serif text-[length:var(--font-size-clients-hed)] font-bold leading-[1.05] tracking-[var(--tracking-clients)] text-cream"
        >
          Trusted by founders,
          <br />
          enterprises, and{" "}
          <em className="font-normal italic text-gold">everyone in between.</em>
        </Reveal>

        <Reveal as="p" delay={0.2} className="max-w-[440px] text-sm leading-[1.7] text-text-muted">
          VC-backed companies across enterprise SaaS, data infrastructure,
          fintech, health, and education.
        </Reveal>
      </div>

      {/* Marquee with progressive blur edges */}
      <div className="relative">
        {/* Edge fades */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-[120px] bg-gradient-to-r from-dark-hero to-transparent max-[900px]:w-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-[120px] bg-gradient-to-l from-dark-hero to-transparent max-[900px]:w-10" />

        <InfiniteSlider speed={60} speedOnHover={20}>
          {clients.map((client) => (
            <div
              key={client.name}
              className="flex min-w-[160px] items-center justify-center border-r border-dark px-[52px] py-[30px]"
            >
              <Image
                src={client.logo}
                alt={client.name}
                width={120}
                height={36}
                className="h-9 w-auto max-w-[120px] object-contain brightness-0 invert opacity-45 transition-opacity duration-400 hover:opacity-75"
              />
            </div>
          ))}
        </InfiniteSlider>
      </div>
    </section>
  );
}

"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Reveal } from "@/components/ui/reveal";
import { testimonials, type Testimonial } from "@/lib/data";

function TestimonialCard({
  testimonial,
  delay,
}: {
  testimonial: Testimonial;
  delay: number;
}) {
  return (
    <Reveal delay={delay} className="h-full">
      <motion.div
        className="group relative flex h-full flex-col overflow-hidden bg-dark p-10 px-8 transition-colors duration-400 hover:bg-dark-card max-[600px]:p-7 max-[600px]:px-6"
        whileHover="hover"
      >
        <motion.div
          className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold to-transparent"
          initial={{ scaleX: 0 }}
          variants={{ hover: { scaleX: 1 } }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        />

        <div className="mb-4 font-serif text-[56px] leading-none text-text-mark">
          &ldquo;
        </div>
        <p className="mb-7 flex-grow text-sm leading-[1.85] text-text-light">
          {testimonial.fragments.map((frag, i) =>
            "strong" in frag ? (
              <strong
                key={i}
                className="font-semibold text-text-gold-strong"
              >
                {frag.text}
              </strong>
            ) : (
              <span key={i}>{frag.text}</span>
            )
          )}
        </p>
        <div className="flex items-center gap-3">
          <div className="h-11 w-11 flex-shrink-0 overflow-hidden rounded-full border border-dark-border">
            <Image
              src={testimonial.avatar}
              alt={testimonial.name}
              width={44}
              height={44}
              className="h-full w-full object-cover"
            />
          </div>
          <div>
            <div className="text-[13px] font-semibold text-text-warm">
              {testimonial.name}
            </div>
            <div className="mt-0.5 text-[12px] text-text-light">
              {testimonial.role}
            </div>
          </div>
        </div>
      </motion.div>
    </Reveal>
  );
}

export function Testimonials() {
  return (
    <section className="bg-dark py-[120px] text-cream max-[900px]:py-20 max-[600px]:py-16 max-[600px]:px-5">
      <div className="mx-auto max-w-[1200px] px-12 max-[900px]:px-6">
        <Reveal direction="left" className="mb-16 flex items-center gap-4 text-[10px] uppercase tracking-[4px] text-gold">
          Chapter 05 — Kind Words
          <span className="h-px flex-1 bg-dark-subtle" />
        </Reveal>

        <Reveal
          as="h2"
          className="mb-[72px] font-serif text-[length:var(--font-size-section)] font-bold leading-none tracking-[var(--tracking-section)]"
        >
          What people say
          <br />
          when I&apos;m{" "}
          <em className="font-normal italic text-gold">not in the room.</em>
        </Reveal>

        <div className="grid grid-cols-3 gap-px bg-dark-grid max-[900px]:grid-cols-1">
          {testimonials.map((t, i) => (
            <TestimonialCard
              key={t.name}
              testimonial={t}
              delay={((i % 3) + 1) * 0.1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

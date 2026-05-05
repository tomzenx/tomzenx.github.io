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
      className="group relative overflow-hidden bg-[rgba(255,255,255,0.04)] p-7 px-[22px] transition-colors duration-300 hover:bg-[rgba(255,255,255,0.06)]"
      whileHover="hover"
    >
      <div className="mb-2.5 font-serif text-[10px] tracking-[2px] text-gold-label">
        {discipline.num}
      </div>
      <div className="mb-1.5 text-[13px] font-semibold tracking-[-0.3px] text-cream">
        {discipline.name}
      </div>
      <div className="text-xs leading-[1.55] text-text-muted">
        {discipline.desc}
      </div>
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

export function Disciplines() {
  return (
    <section className="bg-dark py-[120px] max-[900px]:py-20 max-[600px]:py-16 max-[600px]:px-5">
      <div className="mx-auto max-w-[1200px] px-12 max-[900px]:px-6">
        <Reveal
          direction="left"
          className="mb-4 flex items-center gap-4 text-[10px] uppercase tracking-[4px] text-gold-label"
        >
          Disciplines
          <span className="h-px flex-1 bg-gold-light/30" />
        </Reveal>
        <Reveal
          as="h2"
          delay={0.1}
          className="mb-16 max-w-[720px] font-serif text-[length:var(--font-size-section)] font-bold leading-[1.08] tracking-[-2px] text-cream max-[900px]:mb-12"
        >
          What I{" "}
          <em className="font-normal italic text-gold">do.</em>
        </Reveal>
        <Reveal direction="scale" delay={0.2}>
          <div className="grid grid-cols-3 gap-px bg-[rgba(200,169,110,0.15)] max-[900px]:grid-cols-2 max-[600px]:grid-cols-1">
            {disciplines.map((d) => (
              <DisciplineCard key={d.num} discipline={d} />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

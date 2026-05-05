"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Reveal } from "@/components/ui/reveal";
import { clients } from "@/lib/data";

const ROWS = 2;
const COLS = 5;
const VISIBLE = ROWS * COLS;
const SWAP_INTERVAL_MS = 2400;

export function Clients() {
  const reducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(() => clients.slice(0, VISIBLE));

  useEffect(() => {
    if (reducedMotion) return;
    if (clients.length <= VISIBLE) return;

    const interval = setInterval(() => {
      setVisible((current) => {
        const currentNames = new Set(current.map((c) => c.name));
        const reserve = clients.filter((c) => !currentNames.has(c.name));
        if (reserve.length === 0) return current;

        const incoming = reserve[Math.floor(Math.random() * reserve.length)];
        const slot = Math.floor(Math.random() * VISIBLE);
        const next = [...current];
        next[slot] = incoming;
        return next;
      });
    }, SWAP_INTERVAL_MS);

    return () => clearInterval(interval);
  }, [reducedMotion]);

  return (
    <section className="bg-dark-hero py-[100px] text-cream">
      <div className="mx-auto max-w-[1200px] px-12 max-[900px]:px-6 max-[600px]:px-5">
        <Reveal direction="left" className="mb-16 flex items-center gap-4 text-[10px] uppercase tracking-[4px] text-gold">
          Chapter 03 — Clients
          <span className="h-px flex-1 bg-dark-card" />
        </Reveal>

        <Reveal
          as="h2"
          className="mb-3.5 font-serif text-[length:var(--font-size-clients-hed)] font-bold leading-[1.05] tracking-[var(--tracking-clients)] text-cream"
        >
          Worked with founders,
          <br />
          enterprises, and{" "}
          <em className="font-normal italic text-gold">everyone in between.</em>
        </Reveal>

        <Reveal as="p" delay={0.2} className="mb-[72px] max-w-[440px] text-sm leading-[1.7] text-text-muted">
          VC-backed companies across enterprise SaaS, data infrastructure,
          fintech, health, and education.
        </Reveal>

        <Reveal>
          <div className="grid grid-cols-5 grid-rows-2 gap-x-8 gap-y-14 max-[600px]:grid-cols-2 max-[600px]:grid-rows-5 max-[600px]:gap-y-10">
            {visible.map((client, i) => (
              <div
                key={i}
                className="relative flex aspect-[3/2] items-center justify-center overflow-hidden"
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={client.name}
                    initial={reducedMotion ? false : { opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reducedMotion ? { opacity: 1 } : { opacity: 0, y: -24 }}
                    transition={{
                      duration: reducedMotion ? 0 : 0.55,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="flex h-full w-full items-center justify-center"
                  >
                    <Image
                      src={client.logo}
                      alt={client.name}
                      width={180}
                      height={56}
                      sizes="(min-width: 1440px) 180px, (min-width: 1024px) 150px, 120px"
                      style={{
                        width: "auto",
                        height: "auto",
                        transform: `scale(${client.scale ?? 1})`,
                      }}
                      className="max-h-9 max-w-[120px] object-contain opacity-45 brightness-0 invert transition-opacity duration-300 hover:opacity-80 lg:max-h-11 lg:max-w-[150px] xl:max-h-14 xl:max-w-[180px]"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

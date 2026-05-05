"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

const ease = [0.16, 1, 0.3, 1] as const;

function WordReveal({
  text,
  startDelay,
  isEm,
}: {
  text: string;
  startDelay: number;
  isEm?: boolean;
}) {
  const words = text.split(" ");
  return (
    <>
      {words.map((word, i) => {
        const el = (
          <motion.span
            key={i}
            className="inline-block"
            initial={{ opacity: 0, y: "110%", filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{
              duration: 0.9,
              delay: startDelay + i * 0.06,
              ease,
            }}
          >
            {isEm ? (
              <em className="font-normal italic text-gold">{word}</em>
            ) : (
              word
            )}
          </motion.span>
        );
        return (
          <span key={i}>
            {el}
            {i < words.length - 1 ? " " : ""}
          </span>
        );
      })}
    </>
  );
}

export function Hero() {
  const shouldReduce = useReducedMotion();
  const { scrollY } = useScroll();
  const scrollIndicatorOpacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section className="relative flex min-h-[88vh] flex-col items-center justify-center overflow-hidden bg-dark-hero px-[60px] pt-24 pb-[72px] text-center text-cream max-[900px]:px-6 max-[900px]:pt-20 max-[600px]:px-5 max-[600px]:pt-16 max-[600px]:pb-12">
      {/* Grain texture */}
      <div
        className="pointer-events-none absolute inset-[-50%] opacity-40 animate-grain"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Floating orbs */}
      <div className="absolute -top-[150px] -right-[100px] h-[500px] w-[500px] rounded-full bg-[rgba(200,169,110,0.06)] blur-[80px] animate-float-1 pointer-events-none" />
      <div className="absolute -bottom-[100px] -left-[60px] h-[350px] w-[350px] rounded-full bg-[rgba(139,115,85,0.07)] blur-[80px] animate-float-2 pointer-events-none" />
      <div className="absolute top-[40%] left-[25%] h-[250px] w-[250px] rounded-full bg-[rgba(200,169,110,0.04)] blur-[80px] animate-float-3 pointer-events-none" />

      {/* Eyebrow */}
      <motion.p
        className="mb-6 text-[11px] uppercase tracking-[3px] text-text-muted max-[600px]:text-[10px] max-[600px]:tracking-[2px]"
        initial={shouldReduce ? false : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.5, ease }}
      >
        Product Designer &middot; <span className="text-gold">13 yrs</span>
        {" "}at Cisco &middot; 80,000 employees globally
      </motion.p>

      {/* Heading with word-by-word reveal */}
      <h1 className="mb-6 max-w-[960px] font-serif text-[length:var(--font-size-hero)] font-bold leading-none tracking-[var(--tracking-hero)] max-[900px]:tracking-[-1.5px] max-[600px]:tracking-[-1px]">
        {shouldReduce ? (
          <>
            <span className="block overflow-hidden pb-[0.18em] -mb-[0.18em]">
              <span className="block">Enterprise discipline.</span>
            </span>
            <span className="block overflow-hidden pb-[0.18em] -mb-[0.18em]">
              <span className="block">
                Startup <em className="font-normal italic text-gold">speed.</em>
              </span>
            </span>
          </>
        ) : (
          <>
            <span className="block overflow-hidden pb-[0.18em] -mb-[0.18em]">
              <span className="block">
                <WordReveal text="Enterprise discipline." startDelay={0.5} />
              </span>
            </span>
            <span className="block overflow-hidden pb-[0.18em] -mb-[0.18em]">
              <span className="block">
                <WordReveal text="Startup" startDelay={0.68} />
                {" "}
                <WordReveal text="speed." startDelay={0.8} isEm />
              </span>
            </span>
          </>
        )}
      </h1>

      {/* Subhead */}
      <motion.p
        className="mx-auto mb-8 max-w-[500px] text-base leading-[1.8] text-text-lighter max-[600px]:text-[15px]"
        initial={shouldReduce ? false : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 1.1, ease }}
      >
        Product design for teams that need to ship fast and survive
        scrutiny.
      </motion.p>

      {/* CTA */}
      <motion.div
        className="flex flex-wrap justify-center gap-4"
        initial={shouldReduce ? false : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.25, ease }}
      >
        <a
          href="mailto:tomzenx@gmail.com"
          className="relative inline-flex items-center gap-2.5 overflow-hidden bg-gold px-12 py-5 text-[13px] font-semibold uppercase tracking-[3px] text-dark no-underline transition-transform duration-200 hover:-translate-y-0.5"
        >
          Say Hello →
        </a>
        <a
          href="#work"
          aria-label="Jump to selected work"
          className="inline-flex items-center gap-2.5 border border-gold-light px-12 py-5 text-[13px] font-medium uppercase tracking-[3px] text-gold-muted no-underline transition-all duration-300 hover:border-gold-muted hover:-translate-y-0.5"
        >
          See the work ↓
        </a>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 pointer-events-none max-[600px]:bottom-6"
        initial={shouldReduce ? false : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 1.5, ease }}
        style={{ opacity: scrollIndicatorOpacity }}
      >
        <span className="text-[9px] uppercase tracking-[3px] text-[#3a3a3a]">
          Scroll
        </span>
        <div className="relative h-12 w-px overflow-hidden bg-gradient-to-b from-dark-border to-transparent">
          <div className="absolute inset-0 animate-scroll-down bg-gold" />
        </div>
      </motion.div>
    </section>
  );
}

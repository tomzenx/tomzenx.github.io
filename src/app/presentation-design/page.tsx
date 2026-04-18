"use client";

import Image from "next/image";
import { useState } from "react";
import { motion } from "framer-motion";
import { Nav } from "@/components/layout/nav";
import { Footer } from "@/components/layout/footer";
import { Reveal } from "@/components/ui/reveal";

function BeforeAfter({
  beforeSrc,
  afterSrc,
  label,
}: {
  beforeSrc: string;
  afterSrc: string;
  label: string;
}) {
  const [pressed, setPressed] = useState(false);

  return (
    <Reveal direction="scale" delay={0.4}>
      <div
        className="group relative cursor-pointer overflow-hidden rounded-lg"
        tabIndex={0}
        role="button"
        aria-label={`${label} — before and after. Activate to reveal the polished version.`}
        aria-pressed={pressed}
        onClick={() => setPressed(!pressed)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setPressed(!pressed);
          }
        }}
      >
        <Image
          src={beforeSrc}
          alt=""
          width={1200}
          height={675}
          className="block w-full"
        />
        <div
          className={`absolute inset-0 transition-opacity duration-500 ${
            pressed ? "opacity-100" : "opacity-0 group-hover:opacity-100 group-focus:opacity-100"
          }`}
        >
          <Image
            src={afterSrc}
            alt=""
            width={1200}
            height={675}
            className="block h-full w-full object-cover"
          />
        </div>
        <span
          className={`absolute bottom-4 right-4 bg-[rgba(0,0,0,0.6)] px-3 py-1.5 text-[10px] uppercase tracking-[2px] text-text-cream-muted transition-opacity duration-300 ${
            pressed ? "opacity-0" : "group-hover:opacity-0"
          }`}
          aria-hidden="true"
        >
          Hover to reveal
        </span>
      </div>
    </Reveal>
  );
}

const chapters = [
  {
    num: "01",
    title: "Series A Pitch Deck",
    meta: "Startup X — 2025",
    intro:
      "Transformed a founder's rough bullet points into a narrative-driven deck that helped close a $4M seed round. Focused on story arc, data visualization, and investor psychology.",
    before: "/assets/cs-presentations/chapter-01-before.jpg",
    after: "/assets/cs-presentations/chapter-01-after.jpg",
    variant: "cream" as const,
  },
  {
    num: "02",
    title: "Q4 Earnings Presentation",
    meta: "Cisco — 2024",
    intro:
      "Redesigned the quarterly earnings deck for executive leadership. Simplified dense financial data into clear visual narratives while maintaining compliance requirements.",
    before: "/assets/cs-presentations/chapter-02-before.jpg",
    after: "/assets/cs-presentations/chapter-02-after.jpg",
    variant: "dark" as const,
  },
  {
    num: "03",
    title: "Product Launch Keynote",
    meta: "Acme Corp — 2024",
    intro:
      "Built a keynote deck for a B2B product launch event. Crafted the visual identity, speaker notes structure, and audience-facing handout from a rough outline.",
    before: "/assets/cs-presentations/chapter-03-before.jpg",
    after: "/assets/cs-presentations/chapter-03-after.jpg",
    variant: "cream" as const,
  },
];

export default function PresentationDesign() {
  return (
    <>
      <Nav />
      <main id="main-content">
        {/* Breadcrumb */}
        <nav
          className="mx-auto max-w-[1200px] px-12 pt-[100px] max-[900px]:px-6 max-[900px]:pt-20 max-[600px]:px-5 max-[600px]:pt-16"
          aria-label="Breadcrumb"
        >
          <ol className="flex list-none gap-2 text-[11px] uppercase tracking-[2px] text-text-light">
            <li>
              <a href="/" className="text-gold no-underline hover:underline">
                Home
              </a>
            </li>
            <li className="before:mr-2 before:text-text-faint before:content-['/']">
              <a
                href="/#work"
                className="text-gold no-underline hover:underline"
              >
                Work
              </a>
            </li>
            <li
              className="before:mr-2 before:text-text-faint before:content-['/']"
              aria-current="page"
            >
              Presentation Design
            </li>
          </ol>
        </nav>

        {/* Hero */}
        <section className="bg-dark-hero py-[120px] text-cream max-[900px]:py-20 max-[600px]:py-16 max-[600px]:px-5">
          <div className="mx-auto max-w-[1200px] px-12 max-[900px]:px-6">
            <Reveal className="mb-6 text-[10px] uppercase tracking-[4px] text-gold">
              Presentation Design
            </Reveal>
            <Reveal
              as="h1"
              delay={0.1}
              className="mb-5 font-serif text-[length:var(--font-size-section)] font-bold leading-none tracking-[var(--tracking-section)]"
            >
              Decks that close rounds
              <br />
              and{" "}
              <em className="font-normal italic text-gold">move rooms.</em>
            </Reveal>
            <Reveal as="p" delay={0.2} className="mb-6 max-w-[560px] text-base leading-[1.8] text-text-muted">
              From raw slides to polished narratives for startups, enterprises,
              and everyone in between.
            </Reveal>
            <Reveal delay={0.3}>
              <div className="flex max-w-[480px] gap-px bg-dark-border max-[900px]:max-w-full max-[900px]:flex-col">
                {[
                  { label: "Role", value: "Designer" },
                  { label: "Type", value: "Pitch & Internal" },
                  { label: "Projects", value: "3+" },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="flex flex-1 flex-col gap-1.5 bg-dark-hero px-6 py-5"
                  >
                    <span className="text-[10px] uppercase tracking-[3px] text-gold">
                      {stat.label}
                    </span>
                    <span className="text-sm font-medium text-cream">
                      {stat.value}
                    </span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* Chapters */}
        {chapters.map((ch) => (
          <section
            key={ch.num}
            className={`py-[120px] max-[900px]:py-20 max-[600px]:py-16 max-[600px]:px-5 ${
              ch.variant === "dark"
                ? "bg-dark-hero text-cream"
                : "bg-cream text-dark"
            }`}
          >
            <div className="mx-auto max-w-[1200px] px-12 max-[900px]:px-6">
              <Reveal
                className={`mb-6 text-[10px] uppercase tracking-[4px] ${
                  ch.variant === "dark" ? "text-gold" : "text-gold-label"
                }`}
              >
                Chapter {ch.num}
              </Reveal>
              <Reveal
                as="h2"
                delay={0.1}
                className={`mb-5 font-serif text-[length:var(--font-size-section)] font-bold leading-none tracking-[var(--tracking-section)] ${
                  ch.variant === "dark" ? "text-cream" : ""
                }`}
              >
                {ch.title}
              </Reveal>
              <Reveal
                as="p"
                delay={0.2}
                className={`mb-6 text-[11px] uppercase tracking-[2px] ${
                  ch.variant === "dark" ? "text-text-faint" : "text-text-muted"
                }`}
              >
                {ch.meta}
              </Reveal>
              <Reveal
                as="p"
                delay={0.3}
                className={`mb-12 max-w-[680px] text-[15px] leading-[1.85] ${
                  ch.variant === "dark" ? "text-text-light" : "text-text-body"
                }`}
              >
                {ch.intro}
              </Reveal>
              <BeforeAfter
                beforeSrc={ch.before}
                afterSrc={ch.after}
                label={ch.title}
              />
            </div>
          </section>
        ))}
      </main>
      <Footer />
    </>
  );
}

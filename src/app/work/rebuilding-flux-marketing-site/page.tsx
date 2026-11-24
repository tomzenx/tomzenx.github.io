import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Manrope, Geist_Mono } from "next/font/google";
import { Nav } from "@/components/layout/nav";
import { Footer } from "@/components/layout/footer";
import { Reveal } from "@/components/ui/reveal";
import { BeforeAfter } from "@/components/ui/before-after";
import {
  StatCard,
  Callout,
  SectionLabel,
  GoalCard,
  ConstraintCard,
  DecisionStory,
  ImpactCard,
  ReflectionItem,
} from "@/components/case-study/cards";
import { NextCaseStudy } from "@/components/case-study/next-case-study";
import { BrandShowcase } from "./_panels";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "800"],
  variable: "--font-manrope",
  display: "swap",
});
const geistMono = Geist_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Rebuilding Flux's Marketing Site — Tommy Truong",
  description:
    "An engineering intelligence platform deserved a marketing surface that read the part. Brand, design system, and a custom Next.js build from scratch.",
  alternates: { canonical: "/work/rebuilding-flux-marketing-site" },
  robots: { index: false, follow: false },
  openGraph: {
    title: "Rebuilding Flux's Marketing Site",
    description:
      "Brand, design system, and seven custom marketing pages — built from a templated Webflow site to a code-first design system.",
    url: "/work/rebuilding-flux-marketing-site",
    images: ["/assets/cs-flux/flux-collage.webp"],
  },
};

export default function FluxCaseStudy() {
  return (
    <>
      <Nav />
      <main id="main-content">
        {/* Hero */}
        <section className="bg-dark-hero pt-[100px] pb-[120px] text-cream max-[900px]:pb-20 max-[600px]:pb-16 max-[600px]:px-5">
          {/* Breadcrumb */}
          <nav
            className="mx-auto mb-16 max-w-[1200px] px-12 max-[900px]:px-6 max-[600px]:mb-12 max-[600px]:px-5"
            aria-label="Breadcrumb"
          >
            <ol className="flex list-none gap-2 text-[11px] uppercase tracking-[2px] text-text-muted">
              <li>
                <Link href="/" className="text-gold no-underline hover:underline">
                  Home
                </Link>
              </li>
              <li className="before:mr-2 before:text-text-faint before:content-['/']">
                <Link
                  href="/#work"
                  className="text-gold no-underline hover:underline"
                >
                  Work
                </Link>
              </li>
              <li
                className="before:mr-2 before:text-text-faint before:content-['/']"
                aria-current="page"
              >
                Rebuilding Flux&apos;s Marketing Site
              </li>
            </ol>
          </nav>
          <div className="mx-auto max-w-[1200px] px-12 max-[900px]:px-6">
            <div className="text-center">
              <Reveal className="mb-4 text-[11px] uppercase tracking-[3px] text-gold">
                Flux
              </Reveal>
              <Reveal
                as="h1"
                delay={0.1}
                className="mb-5 font-serif text-[length:var(--font-size-section)] font-bold leading-none tracking-[var(--tracking-section)]"
              >
                Rebuilding Flux&apos;s
                <br />
                <em className="font-normal italic text-gold">Marketing Site</em>
              </Reveal>
              <Reveal
                as="p"
                delay={0.2}
                className="mx-auto mb-10 max-w-[600px] text-base leading-[1.8] text-text-muted"
              >
                An engineering intelligence platform deserved a marketing
                surface that read the part.
              </Reveal>
              <Reveal delay={0.3}>
                <div className="mx-auto flex max-w-[600px] gap-px bg-dark-border max-[900px]:max-w-full max-[900px]:flex-col">
                  <StatCard label="Year" value="2026" />
                  <StatCard label="Role" value="Lead Designer (Freelance)" />
                  <StatCard label="Process" value="Brand → System → Build" />
                </div>
              </Reveal>
            </div>
          </div>
          <Reveal direction="scale" delay={0.4}>
            <div className="mx-auto mt-16 max-w-[1100px] px-12 max-[900px]:px-6 max-[600px]:px-5">
              <Image
                src="/assets/cs-flux/flux-collage.webp"
                alt="Flux marketing site — selected pages"
                width={1200}
                height={675}
                className="w-full rounded-lg"
                preload
                sizes="(max-width: 900px) 100vw, 1100px"
              />
            </div>
          </Reveal>
        </section>

        {/* Overview */}
        <section className="bg-dark py-[100px] text-cream max-[900px]:py-16 max-[600px]:py-12 max-[600px]:px-5">
          <div className="mx-auto max-w-[720px] px-12 max-[900px]:px-6">
            <SectionLabel>Overview</SectionLabel>
            <Reveal delay={0.1}>
              <div className="mb-10 flex gap-px bg-dark-border max-[900px]:flex-col">
                <StatCard
                  label="Audience"
                  value="Engineering leaders, prospects, and the team"
                />
                <StatCard
                  label="Scope"
                  value="Brand voice + design system + 7 marketing pages"
                />
                <StatCard
                  label="Platform"
                  value="Webflow boilerplate → Next.js + custom system"
                />
              </div>
            </Reveal>
            <Reveal
              as="p"
              delay={0.2}
              className="text-[15px] leading-[1.85] text-text-muted"
            >
              Flux is a code-first engineering intelligence platform. The
              product had a real story to tell — but the marketing site was
              an inherited template that didn&apos;t carry it. I came in to
              re-queue the existing site, run design feedback rounds with the
              founding team, build a new visual identity from primitives, and
              ship the surface that finally matched what was under the hood.
            </Reveal>
          </div>
        </section>

        {/* Problem */}
        <section className="bg-dark-hero py-[100px] text-cream max-[900px]:py-16 max-[600px]:py-12 max-[600px]:px-5">
          <div className="mx-auto max-w-[1100px] px-12 max-[900px]:px-6">
            <SectionLabel>The Problem</SectionLabel>
            <div className="grid grid-cols-2 gap-12 max-[900px]:grid-cols-1 max-[900px]:gap-10">
              <div>
                <Reveal
                  as="h2"
                  delay={0.1}
                  className="mb-5 font-serif text-[length:var(--font-size-cs-h2)] font-bold leading-[1.05]"
                >
                  <em className="font-normal italic text-gold">Boilerplate</em>{" "}
                  dressed as brand.
                </Reveal>
                <Reveal
                  as="p"
                  delay={0.2}
                  className="text-[15px] leading-[1.85] text-text-muted"
                >
                  The inherited site was a templated Webflow build that
                  didn&apos;t match the technical depth of the product. Voice
                  was generic, the visual system was thin, and the surface
                  couldn&apos;t hold a long-form story without bending. As the
                  product matured, the gap between what Flux did and how the
                  site sounded kept widening.
                </Reveal>
              </div>
              <div className="flex flex-col gap-3">
                <Reveal delay={0.15}>
                  <Callout>Inherited template, not a system</Callout>
                </Reveal>
                <Reveal delay={0.2}>
                  <Callout>Voice didn&apos;t match the product</Callout>
                </Reveal>
                <Reveal delay={0.25}>
                  <Callout>No room for editorial content</Callout>
                </Reveal>
                <Reveal delay={0.3}>
                  <Callout danger>
                    Surface was actively undercutting the pitch
                  </Callout>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        {/* Goals */}
        <section className="bg-dark py-[100px] text-cream max-[900px]:py-16 max-[600px]:py-12 max-[600px]:px-5">
          <div className="mx-auto max-w-[1100px] px-12 max-[900px]:px-6">
            <SectionLabel>01 — Goals</SectionLabel>
            <Reveal
              as="h2"
              delay={0.1}
              className="mb-6 font-serif text-[length:var(--font-size-cs-h2)] font-bold leading-[1.05]"
            >
              What <em className="font-normal italic text-gold">success</em>{" "}
              looked like.
            </Reveal>
            <Reveal
              as="p"
              delay={0.2}
              className="mb-12 max-w-[600px] text-[15px] leading-[1.85] text-text-muted"
            >
              Three outcomes anchored every decision — so the work could be
              measured against the pitch, not against taste.
            </Reveal>
            <div className="grid grid-cols-3 gap-6 max-[900px]:grid-cols-1">
              <GoalCard
                delay={0.1}
                title="Make the positioning visible"
                description="Code-first engineering intelligence had to be felt at first scroll — not buried three sections deep behind brochure copy."
                icon={<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="3"/></svg>}
              />
              <GoalCard
                delay={0.15}
                title="Build a system, not a site"
                description="Tokens, type, and motion canonized first — pages assembled on top. Future pages should fall out of the system, not start from scratch."
                icon={<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></svg>}
              />
              <GoalCard
                delay={0.2}
                title="Open a path for editorial depth"
                description="The product story needed long-form pillar pages and a real publishing surface — not a feature wall and a contact form."
                icon={<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" /></svg>}
              />
            </div>
          </div>
        </section>

        {/* Constraints */}
        <section className="bg-dark-hero py-[100px] text-cream max-[900px]:py-16 max-[600px]:py-12 max-[600px]:px-5">
          <div className="mx-auto max-w-[1100px] px-12 max-[900px]:px-6">
            <SectionLabel>02 — Constraints</SectionLabel>
            <Reveal
              as="h2"
              delay={0.1}
              className="mb-6 font-serif text-[length:var(--font-size-cs-h2)] font-bold leading-[1.05]"
            >
              Designing within{" "}
              <em className="font-normal italic text-gold">reality</em>.
            </Reveal>
            <Reveal
              as="p"
              delay={0.2}
              className="mb-12 max-w-[600px] text-[15px] leading-[1.85] text-text-muted"
            >
              The team was in active product motion. Every decision had to be
              shippable in days, not quarters — and the system had to grow
              while it was being used.
            </Reveal>
            <div className="grid grid-cols-3 gap-6 max-[900px]:grid-cols-1">
              <ConstraintCard
                delay={0.1}
                title="Active product motion"
                description="The team couldn't slow down for a redesign. Iteration cycles had to land in days, around shipping work — not block it."
                icon={<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><line x1="10" x2="14" y1="2" y2="2" /><line x1="12" x2="15" y1="14" y2="11" /><circle cx="12" cy="14" r="8" /></svg>}
              />
              <ConstraintCard
                delay={0.15}
                title="System forming mid-flight"
                description="Pages had to ship while tokens, motion, and component patterns were still being decided — designing the rules and consuming them at the same time."
                icon={<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12a9 9 0 1 1-6.219-8.56"/><path d="M21 3v6h-6"/></svg>}
              />
              <ConstraintCard
                delay={0.2}
                title="Stack swap mid-project"
                description="Migration from Webflow to Next.js meant rebuilding the surface custom — no off-the-shelf templates, every component authored from primitives."
                icon={<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" /></svg>}
              />
            </div>
          </div>
        </section>

        {/* Solution */}
        <section className="bg-dark py-[100px] text-cream max-[900px]:py-16 max-[600px]:py-12 max-[600px]:px-5">
          <div className="mx-auto max-w-[1100px] px-12 max-[900px]:px-6">
            <SectionLabel>03 — Approach</SectionLabel>
            <Reveal
              as="h2"
              delay={0.1}
              className="mb-6 font-serif text-[length:var(--font-size-cs-h2)] font-bold leading-[1.05]"
            >
              <em className="font-normal italic text-gold">
                System first
              </em>
              , then surface.
            </Reveal>
            <Reveal
              as="p"
              delay={0.2}
              className="mb-12 max-w-[640px] text-[15px] leading-[1.85] text-text-muted"
            >
              Capture the existing site as a regression baseline, run tight
              feedback rounds with the founding team, then build a token-led
              system that pages assemble onto. Less ad-hoc, more compounding.
            </Reveal>
            <div className="grid grid-cols-3 gap-6 max-[900px]:grid-cols-1">
              <ConstraintCard
                delay={0.1}
                title="Snapshot before scalpel"
                description="Captured the live site into the repo before any change. Nothing got overwritten without a regression baseline to compare against."
                icon={<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/></svg>}
              />
              <ConstraintCard
                delay={0.15}
                title="Feedback rounds, not handoffs"
                description="Designs went through the founding team in tight loops — direction calls in days, not weeks. The system grew out of resolved disagreements."
                icon={<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>}
              />
              <ConstraintCard
                delay={0.2}
                title="Primitives before pages"
                description="Color tokens, type scale, motion idioms, and layout rules canonized first. Every new section consumes the system instead of inventing one."
                icon={<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 22 8.5 22 15.5 12 22 2 15.5 2 8.5 12 2"/><line x1="12" y1="22" x2="12" y2="15.5"/><polyline points="22 8.5 12 15.5 2 8.5"/><polyline points="2 15.5 12 8.5 22 15.5"/><line x1="12" y1="2" x2="12" y2="8.5"/></svg>}
              />
            </div>
          </div>
        </section>

        {/* System — chapter intro, then brand showcase as editorial plates */}
        <section className={`${manrope.variable} ${geistMono.variable} bg-dark-hero py-[100px] text-cream max-[900px]:py-16 max-[600px]:py-12 max-[600px]:px-5`}>
          <div className="mx-auto mb-16 max-w-[1100px] px-12 max-[900px]:mb-12 max-[900px]:px-6">
            <SectionLabel>04 — System</SectionLabel>
            <Reveal
              as="h2"
              delay={0.1}
              className="mb-6 font-serif text-[length:var(--font-size-cs-h2)] font-bold leading-[1.05]"
            >
              Designing the{" "}
              <em className="font-normal italic text-gold">system</em>, not
              just the site.
            </Reveal>
            <Reveal
              as="p"
              delay={0.2}
              className="max-w-[640px] text-[15px] leading-[1.85] text-text-muted"
            >
              The deliverable wasn&apos;t a site — it was the rules underneath
              one. Tokens, type, motion, components — canonized first, consumed
              by every page after.
            </Reveal>
          </div>
          <BrandShowcase />
        </section>

        {/* Key Decisions */}
        <section className="bg-dark py-[100px] text-cream max-[900px]:py-16 max-[600px]:py-12 max-[600px]:px-5">
          <div className="mx-auto max-w-[1100px] px-12 max-[900px]:px-6">
            <SectionLabel>05 — Key Decisions</SectionLabel>
            <Reveal
              as="h2"
              delay={0.1}
              className="mb-6 font-serif text-[length:var(--font-size-cs-h2)] font-bold leading-[1.05]"
            >
              How we navigated{" "}
              <em className="font-normal italic text-gold">ambiguity</em>.
            </Reveal>
            <Reveal
              as="p"
              delay={0.2}
              className="mb-12 max-w-[600px] text-[15px] leading-[1.85] text-text-muted"
            >
              Every project hits forks where the right move isn&apos;t
              obvious. These were ours — and why we made the calls we did.
            </Reveal>
            <div className="flex flex-col gap-8">
              <DecisionStory
                delay={0.1}
                title="Snapshot the live site before redesigning"
                situation="The inherited site was thin, but it was shipping — it had positioning, copy, and visual cues the team had earned over time."
                call="Captured every page into the repo as a frozen reference before touching anything. The snapshot became the regression baseline — every redesigned section had to answer to it."
                outcome="Nothing got lost in the rebuild. When something on the new site felt thinner than the old, we caught it in the comparison instead of after launch."
              />
              <DecisionStory
                delay={0.15}
                title="Editorial pillar pages over brochure copy"
                situation="The product story was technical and worth pacing — but a feature grid wasn't going to carry it. The default move would have been more sections, more cards."
                call="Built the central positioning page as a long-form essay — chapter pacing, rotating accents, scroll progress, and a quiet manifesto closer. Treated it as editorial, not marketing."
                outcome="The page reads at the depth the product deserves, and the format unlocked the rest of the site — blog template, customer stories pattern, and the resources surface all inherited the editorial treatment."
              />
              <DecisionStory
                delay={0.2}
                title="One accent per section"
                situation="Early iterations let multiple brand accents coexist inside a single section — heading in one color, icons in another, CTA in a third. It felt rich; it scanned as noise."
                call="Locked a single highlight per section: one accent across heading span, hairline, eyebrow, icon halos, and CTA. The brand rotates between sections, never within them."
                outcome="The whole site got quieter and more deliberate. The rule became the spine of the design system — every new page now inherits a section-by-section accent rotation."
              />
            </div>
          </div>
        </section>

        {/* Impact */}
        <section className="bg-dark-hero py-[100px] text-cream max-[900px]:py-16 max-[600px]:py-12 max-[600px]:px-5">
          <div className="mx-auto max-w-[1100px] px-12 max-[900px]:px-6">
            <SectionLabel>06 — Impact</SectionLabel>
            <Reveal
              as="h2"
              delay={0.1}
              className="mb-6 font-serif text-[length:var(--font-size-cs-h2)] font-bold leading-[1.05]"
            >
              What it{" "}
              <em className="font-normal italic text-gold">moved</em>.
            </Reveal>
            <Reveal
              as="p"
              delay={0.2}
              className="mb-12 max-w-[600px] text-[15px] leading-[1.85] text-text-muted"
            >
              The shift wasn&apos;t cosmetic. The site changed how the
              product gets read — by leaders evaluating it, by candidates
              considering it, and by the team consuming it as a source of
              truth.
            </Reveal>
            <div className="grid grid-cols-3 gap-6 max-[900px]:grid-cols-1">
              <ImpactCard
                delay={0.1}
                title="Surface that matches the product"
                before="Templated Webflow site that read as generic"
                after="Custom Next.js build with a voice that carries the technical pitch"
                icon={<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M2 8h20"/><path d="M6 12h4"/></svg>}
              />
              <ImpactCard
                delay={0.15}
                title="System the team can extend"
                before="No tokens, no rules, no shared component vocabulary"
                after="Brand guide canonized — accent rotation, typography tiers, and component patterns the team builds against"
                icon={<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2 2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>}
              />
              <ImpactCard
                delay={0.2}
                title="Editorial surface, not a brochure"
                before="Marketing pages with no room for long-form depth"
                after="Pillar pages, blog template, and customer stories pattern — each consuming the same system"
                icon={<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>}
              />
            </div>
          </div>
        </section>

        {/* Highlight Moment */}
        <section className="bg-dark py-[120px] text-cream max-[900px]:py-20 max-[600px]:py-14 max-[600px]:px-5">
          <div className="mx-auto max-w-[720px] px-12 text-center max-[900px]:px-6">
            <Reveal className="mb-6 text-[10px] uppercase tracking-[4px] text-gold">
              Highlight Moment
            </Reveal>
            <Reveal
              as="h2"
              delay={0.1}
              className="mb-6 font-serif text-[clamp(40px,5vw,64px)] font-bold leading-none tracking-[-2px]"
            >
              From{" "}
              <em className="font-normal italic text-gold">
                template to typeset
              </em>
              .
            </Reveal>
            <Reveal
              as="p"
              delay={0.2}
              className="mx-auto mb-12 max-w-[640px] text-[15px] leading-[1.85] text-text-muted"
            >
              The new homepage carries the technical pitch in the first
              fold — chart-led, code-first, no wasted scroll. Drag the
              divider to compare the inherited Webflow site to the live
              redesign.
            </Reveal>
          </div>
          <div className="mx-auto max-w-[1100px] px-12 max-[900px]:px-6">
            <Reveal delay={0.3}>
              <BeforeAfter
                beforeSrc="/assets/cs-flux/old-home.webp"
                afterSrc="/assets/cs-flux/new-home.webp"
                beforeLabel="Inherited Webflow site"
                afterLabel="Custom Next.js redesign"
                alt="Flux homepage — before and after"
              />
            </Reveal>
          </div>
        </section>

        {/* Reflection */}
        <section className="bg-dark-hero py-[100px] text-cream max-[900px]:py-16 max-[600px]:py-12 max-[600px]:px-5">
          <div className="mx-auto max-w-[720px] px-12 max-[900px]:px-6">
            <SectionLabel>Reflection</SectionLabel>
            <Reveal
              as="h2"
              delay={0.1}
              className="mb-10 font-serif text-[length:var(--font-size-cs-h2)] font-bold leading-[1.05]"
            >
              What this{" "}
              <em className="font-normal italic text-gold">taught</em> me.
            </Reveal>
            <div className="flex flex-col gap-8">
              <ReflectionItem
                delay={0.1}
                heading="Build the system before you build the site"
                body="Tokens and rules first feel slower for a week and faster for a year. Every page after the first one falls out of the system instead of starting from scratch."
              />
              <ReflectionItem
                delay={0.15}
                heading="Constraints make brand decisions inevitable"
                body="One-accent-per-section started as a tactical fix and became the spine of the identity. Good rules look obvious in retrospect — they only emerge under pressure."
              />
              <ReflectionItem
                delay={0.2}
                heading="The brand guide is part of the deliverable"
                body="Codifying the rules — accent rotation, typography tiers, motion idioms — is what lets the team keep shipping after I'm gone. The site is the artifact; the system is the gift."
              />
            </div>
          </div>
        </section>

        <NextCaseStudy currentSlug="rebuilding-flux-marketing-site" />
      </main>
      <Footer />
    </>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import { Nav } from "@/components/layout/nav";
import { Footer } from "@/components/layout/footer";
import { Reveal } from "@/components/ui/reveal";
import { ParallaxImage } from "@/components/ui/parallax-image";

export const metadata: Metadata = {
  title: "Consolidating Cisco's Benefits Experience — Tommy Truong",
  description:
    "When 80,000 employees across 96 countries can't find their benefits, the experience is the problem.",
};

function StatCard({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="flex flex-1 flex-col gap-1.5 bg-[rgba(255,255,255,0.04)] px-6 py-5">
      <span className="text-[10px] uppercase tracking-[3px] text-gold">
        {label}
      </span>
      <span className="text-sm font-medium text-cream">{value}</span>
    </div>
  );
}

function Callout({
  children,
  danger,
}: {
  children: React.ReactNode;
  danger?: boolean;
}) {
  return (
    <div
      className={`flex items-start gap-3 rounded-md border px-4 py-3 text-[13px] leading-[1.6] ${
        danger
          ? "border-[rgba(200,80,80,0.3)] bg-[rgba(200,80,80,0.06)] text-[#e06060]"
          : "border-gold/20 bg-[rgba(200,169,110,0.06)] text-text-light"
      }`}
    >
      {children}
    </div>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <Reveal className="mb-6 text-[10px] uppercase tracking-[4px] text-gold">
      {children}
    </Reveal>
  );
}

function GoalCard({
  title,
  description,
  delay,
  icon,
}: {
  title: string;
  description: string;
  delay: number;
  icon: React.ReactNode;
}) {
  return (
    <Reveal
      delay={delay}
      className="rounded-md bg-[rgba(255,255,255,0.04)] p-6"
    >
      <div className="mb-3 text-gold">{icon}</div>
      <h3 className="mb-2 text-[14px] font-semibold text-cream">
        {title}
      </h3>
      <p className="text-[13px] leading-[1.75] text-text-muted">
        {description}
      </p>
    </Reveal>
  );
}

function ConstraintCard({
  title,
  description,
  delay,
  icon,
}: {
  title: string;
  description: string;
  delay: number;
  icon: React.ReactNode;
}) {
  return (
    <Reveal
      delay={delay}
      className="rounded-md bg-[rgba(255,255,255,0.04)] p-6"
    >
      <div className="mb-3 text-gold">{icon}</div>
      <h3 className="mb-2 text-[14px] font-semibold text-cream">
        {title}
      </h3>
      <p className="text-[13px] leading-[1.75] text-text-muted">
        {description}
      </p>
    </Reveal>
  );
}

function PlatformRow({
  challenge,
  response,
  delay,
}: {
  challenge: string;
  response: string;
  delay: number;
}) {
  return (
    <Reveal
      delay={delay}
      className="flex items-start gap-4 rounded-md bg-[rgba(255,255,255,0.04)] p-6 max-[900px]:flex-col"
    >
      <div className="flex-1">
        <span className="mb-1 block text-[10px] uppercase tracking-[2px] text-text-muted">
          Challenge
        </span>
        <p className="text-[13px] leading-[1.7] text-text-light">{challenge}</p>
      </div>
      <span className="text-text-faint max-[900px]:hidden">&rarr;</span>
      <div className="flex-1">
        <span className="mb-1 block text-[10px] uppercase tracking-[2px] text-gold">
          Response
        </span>
        <p className="text-[13px] leading-[1.7] text-text-light">{response}</p>
      </div>
    </Reveal>
  );
}

function DecisionStory({
  title,
  situation,
  call,
  outcome,
  delay,
}: {
  title: string;
  situation: string;
  call: string;
  outcome: string;
  delay: number;
}) {
  return (
    <Reveal
      delay={delay}
      className="rounded-md bg-[rgba(255,255,255,0.04)] p-10 max-[600px]:p-6"
    >
      <h3 className="mb-6 font-serif text-[20px] font-bold leading-[1.2] text-cream">
        {title}
      </h3>
      <div className="flex flex-col gap-4">
        <div>
          <span className="mb-1 block text-[10px] uppercase tracking-[2px] text-text-muted">Situation</span>
          <p className="text-[13px] leading-[1.75] text-text-muted">
            {situation}
          </p>
        </div>
        <div>
          <span className="mb-1 block text-[10px] uppercase tracking-[2px] text-gold">Decision</span>
          <p className="text-[13px] leading-[1.75] text-text-light">
            {call}
          </p>
        </div>
        <div>
          <span className="mb-1 block text-[10px] uppercase tracking-[2px] text-text-muted">Outcome</span>
          <p className="text-[13px] leading-[1.75] text-text-light italic">
            {outcome}
          </p>
        </div>
      </div>
    </Reveal>
  );
}

function ImpactCard({
  title,
  before,
  after,
  delay,
  icon,
}: {
  title: string;
  before: string;
  after: string;
  delay: number;
  icon: React.ReactNode;
}) {
  return (
    <Reveal
      delay={delay}
      className="rounded-md bg-[rgba(255,255,255,0.04)] p-6"
    >
      <div className="mb-3 text-gold">{icon}</div>
      <h3 className="mb-3 text-[14px] font-semibold text-cream">
        {title}
      </h3>
      <p className="mb-2 text-[12px] leading-[1.6] text-text-muted line-through decoration-text-muted/30">
        {before}
      </p>
      <p className="text-[13px] leading-[1.7] text-text-light">{after}</p>
    </Reveal>
  );
}

function ReflectionItem({
  heading,
  body,
  delay,
}: {
  heading: string;
  body: string;
  delay: number;
}) {
  return (
    <Reveal delay={delay} className="border-t border-dark-border pt-6">
      <p className="mb-2 text-[14px] font-semibold text-cream">
        {heading}
      </p>
      <p className="text-[13px] leading-[1.75] text-text-muted">{body}</p>
    </Reveal>
  );
}

export default function CiscoBenefitsCaseStudy() {
  return (
    <>
      <Nav />
      <main id="main-content">
        {/* Hero */}
        <section className="bg-dark-hero pt-[100px] pb-[120px] text-cream max-[900px]:py-20 max-[900px]:pb-20 max-[600px]:py-16 max-[600px]:pb-16 max-[600px]:px-5">
          {/* Breadcrumb */}
          <nav
            className="mx-auto mb-16 max-w-[1200px] px-12 max-[900px]:px-6 max-[600px]:mb-12 max-[600px]:px-5"
            aria-label="Breadcrumb"
          >
            <ol className="flex list-none gap-2 text-[11px] uppercase tracking-[2px] text-text-muted">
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
                Consolidating Cisco&apos;s Benefits Experience
              </li>
            </ol>
          </nav>
          <div className="mx-auto max-w-[1200px] px-12 max-[900px]:px-6">
            <div className="text-center">
              <Reveal className="mb-4 text-[11px] uppercase tracking-[3px] text-gold">
                Cisco
              </Reveal>
              <Reveal
                as="h1"
                delay={0.1}
                className="mb-5 font-serif text-[length:var(--font-size-section)] font-bold leading-none tracking-[var(--tracking-section)]"
              >
                Consolidating Cisco&apos;s
                <br />
                <em className="font-normal italic text-gold">
                  Benefits Experience
                </em>
              </Reveal>
              <Reveal
                as="p"
                delay={0.2}
                className="mx-auto mb-10 max-w-[620px] text-base leading-[1.8] text-text-muted"
              >
                When 80,000 employees across 96 countries can&apos;t find their
                benefits, the experience is the problem.
              </Reveal>
              <Reveal delay={0.3}>
                <div className="mx-auto flex max-w-[540px] gap-px bg-dark-border max-[900px]:max-w-full max-[900px]:flex-col">
                  <StatCard label="Year" value="2024–2025" />
                  <StatCard label="Role" value="Lead Product Designer" />
                  <StatCard label="Process" value="End-to-end" />
                </div>
              </Reveal>
            </div>
          </div>
          <Reveal direction="scale" delay={0.4}>
            <div className="mx-auto mt-16 max-w-[1200px] px-12 max-[900px]:px-6 max-[600px]:px-5">
              <Image
                src="/assets/cs-global-benefits/cisco_benefits-collage.webp"
                alt="Cisco global benefits portal"
                width={1200}
                height={675}
                className="w-full rounded-lg"
                priority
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
                <StatCard label="Users" value="Employees (80,000+)" />
                <StatCard
                  label="Scope"
                  value="Global benefits consolidation across 96 countries"
                />
                <StatCard
                  label="Platforms"
                  value="Adobe Experience Manager, SharePoint & ServiceNow"
                />
              </div>
            </Reveal>
            <Reveal
              as="p"
              delay={0.2}
              className="text-[15px] leading-[1.85] text-text-muted"
            >
              Cisco supports employees across 96 countries — but benefits
              information was scattered across intranet articles, SharePoint
              pages, and Adobe Experience Manager with inconsistent formatting,
              varying freshness, and no shared standard. I was brought in to
              design a unified portal with a single brand and web structure that
              worked for global programs and country-specific initiatives alike,
              and could scale as the program expanded.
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
                  <em className="font-normal italic text-gold">Scattered</em>{" "}
                  across borders, broken by design.
                </Reveal>
                <Reveal
                  as="p"
                  delay={0.2}
                  className="text-[15px] leading-[1.85] text-text-muted"
                >
                  Benefits information for 80,000+ employees across 96 countries
                  lived across three separate systems — each with different
                  formatting, different owners, and no shared standard. Employees
                  couldn&apos;t find what applied to them, and human resources
                  had no reliable way to keep it current.
                </Reveal>
              </div>
              <div className="flex flex-col gap-3">
                <Reveal delay={0.15}>
                  <Callout>Information fragmented across 3+ platforms</Callout>
                </Reveal>
                <Reveal delay={0.2}>
                  <Callout>96 countries, no consistent experience</Callout>
                </Reveal>
                <Reveal delay={0.25}>
                  <Callout>Content outdated and unmanaged</Callout>
                </Reveal>
                <Reveal delay={0.3}>
                  <Callout danger>No content ownership or lifecycle</Callout>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        {/* Parallax break */}
        <ParallaxImage
          src="/assets/cs-global-benefits/benefits_parallax_bg.webp"
          alt=""
          className="h-[600px] max-[600px]:h-[350px]"
        />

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
              With 96 countries and 80,000 employees in scope, we needed clear
              outcomes to keep every decision anchored. Three goals shaped
              everything we built.
            </Reveal>
            <div className="grid grid-cols-3 gap-6 max-[900px]:grid-cols-1">
              <GoalCard
                delay={0.1}
                title="Centralize benefits information"
                description="One clean, navigable destination for all benefits content — no more hunting across platforms."
                icon={<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m16 6 4 14" /><path d="M12 6v14" /><path d="M8 8v12" /><path d="M4 4v16" /></svg>}
              />
              <GoalCard
                delay={0.15}
                title="Surface country-specific content"
                description="Employees find what applies to them — not a wall of global information with no clear path to their region."
                icon={<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" /><circle cx="12" cy="10" r="3" /></svg>}
              />
              <GoalCard
                delay={0.2}
                title="Support global and local initiatives"
                description="A shared structure flexible enough to serve global programs and country-specific initiatives without duplicating work."
                icon={<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10" /><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" /><path d="M2 12h20" /></svg>}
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
              The scale of this project introduced constraints that
              couldn&apos;t be designed around — only designed with.
            </Reveal>
            <div className="grid grid-cols-3 gap-6 max-[900px]:grid-cols-1">
              <ConstraintCard
                delay={0.1}
                title="Volume of content"
                description="The sheer amount of content across 96 countries — each with its own structure, format, and level of completeness — made standardization the hardest part of the project."
                icon={<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 22h14" /><path d="M5 2h14" /><path d="M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22" /><path d="M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2" /></svg>}
              />
              <ConstraintCard
                delay={0.15}
                title="Finding subject matter experts"
                description="Content owners varied by country and were often difficult to identify, reach, or hold accountable — making structured stakeholder coordination essential."
                icon={<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>}
              />
              <ConstraintCard
                delay={0.2}
                title="Country nuances"
                description="Legal, cultural, and structural differences across 96 markets meant no two countries could be treated identically — every template had to flex without breaking."
                icon={<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10" /><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" /><path d="M2 12h20" /></svg>}
              />
            </div>
          </div>
        </section>

        {/* Solution */}
        <section className="bg-dark py-[100px] text-cream max-[900px]:py-16 max-[600px]:py-12 max-[600px]:px-5">
          <div className="mx-auto max-w-[1100px] px-12 max-[900px]:px-6">
            <SectionLabel>03 — Solution</SectionLabel>
            <Reveal
              as="h2"
              delay={0.1}
              className="mb-6 font-serif text-[length:var(--font-size-cs-h2)] font-bold leading-[1.05]"
            >
              <em className="font-normal italic text-gold">One structure,</em>{" "}
              built to flex.
            </Reveal>
            <Reveal
              as="p"
              delay={0.2}
              className="mb-12 max-w-[640px] text-[15px] leading-[1.85] text-text-muted"
            >
              A templated portal that gave every country a consistent experience
              while leaving room for the regional nuance that made each market
              unique.
            </Reveal>
            <div className="grid grid-cols-3 gap-6 max-[900px]:grid-cols-1">
              <ConstraintCard
                delay={0.1}
                title="Templated approach"
                description="Consistent layouts across all countries streamlined design, content production, and development — critical given the timeline and volume involved."
                icon={<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M11 12H3"/><path d="M16 6H3"/><path d="M16 18H3"/><path d="M21 12h-6"/></svg>}
              />
              <ConstraintCard
                delay={0.15}
                title="Global and local architecture"
                description="A shared structure that surfaced global programs at the top level while routing employees to country-specific content without friction."
                icon={<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect width="18" height="18" x="3" y="3" rx="2" ry="2" /><line x1="3" x2="21" y1="9" y2="9" /><line x1="9" x2="9" y1="21" y2="9" /></svg>}
              />
              <ConstraintCard
                delay={0.2}
                title="Phased rollout"
                description="Phase 1 launched with 11 countries — enough to stress-test the template at scale before committing the full program to a single approach."
                icon={<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" /></svg>}
              />
            </div>
          </div>
        </section>

        {/* Parallax break */}
        <ParallaxImage
          src="/assets/cs-global-benefits/benefits_parallax_bg.webp"
          alt=""
          className="h-[500px] max-[600px]:h-[300px]"
        />

        {/* Platform */}
        <section className="bg-dark-hero py-[100px] text-cream max-[900px]:py-16 max-[600px]:py-12 max-[600px]:px-5">
          <div className="mx-auto max-w-[1100px] px-12 max-[900px]:px-6">
            <SectionLabel>04 — Platform</SectionLabel>
            <Reveal
              as="h2"
              delay={0.1}
              className="mb-10 font-serif text-[length:var(--font-size-cs-h2)] font-bold leading-[1.05]"
            >
              Designing within{" "}
              <em className="font-normal italic text-gold">
                AEM &amp; SharePoint
              </em>
            </Reveal>
            <div className="flex flex-col gap-4">
              <PlatformRow
                delay={0.1}
                challenge="Three separate platforms with no unified ownership"
                response="Defined a central portal as the single source of truth, with Adobe Experience Manager as the primary delivery layer"
              />
              <PlatformRow
                delay={0.15}
                challenge="Content varying in format, freshness, and completeness across countries"
                response="Created content templates and guidelines to standardize structure before production began"
              />
              <PlatformRow
                delay={0.2}
                challenge="Adobe Experience Manager limitations for country-level customization and localization"
                response="Built functional pages as a stopgap while exploring future technologies like ServiceNow and Adobe Experience Manager out-of-the-box localization"
              />
            </div>
          </div>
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
              At global scale, every decision has downstream consequences. These
              were the calls that shaped the project.
            </Reveal>
            <div className="flex flex-col gap-8">
              <DecisionStory
                delay={0.1}
                title="Templates as a forcing function"
                situation="With 96 countries, wildly varying content, and a tight timeline, custom design solutions for each market were never realistic. But committing to a single template felt like it would fail the countries with the most nuance."
                call="We built a templated system with defined flex zones — consistent layout and structure across all countries, with space for regional content. This aligned design, content, and development on a single system instead of negotiating country by country."
                outcome="The template held. Consistency came from the structure, not from forcing every country into the same content. It dramatically reduced design and development effort per country while still accommodating real regional differences."
              />
              <DecisionStory
                delay={0.15}
                title="Phase 1: eleven countries, not ninety-six"
                situation="Stakeholders wanted global coverage fast. The temptation was to launch everything at once — but at this scale, a flawed approach deployed to 96 countries is a very expensive mistake."
                call="We scoped Phase 1 to 11 countries. Enough to stress-test the template against real content variation, surface edge cases, and validate the approach before scaling. It gave us a feedback loop before the full program committed."
                outcome="Phase 1 surfaced localization and content ownership gaps that would have compounded badly at full scale. Catching them in 11 countries made them manageable — and set the program up for a more confident rollout in subsequent phases."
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
              The shift wasn&apos;t just visual — it changed how employees found
              benefits information and how the organization managed it going
              forward.
            </Reveal>
            <div className="grid grid-cols-3 gap-6 max-[900px]:grid-cols-1">
              <ImpactCard
                delay={0.1}
                title="Single destination"
                before="Benefits scattered across intranet articles, SharePoint, and Adobe Experience Manager"
                after="One central portal — consistently branded, navigable, and current"
                icon={<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" /><circle cx="12" cy="10" r="3" /></svg>}
              />
              <ImpactCard
                delay={0.15}
                title="Content brought current"
                before="Outdated, unmanaged content with no clear ownership"
                after="Updated content aligned with Cisco's AI initiative — the portal became the anchor for the company's benefits communication strategy"
                icon={<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><polyline points="22 17 13.5 8.5 8.5 13.5 2 7" /><polyline points="16 17 22 17 22 11" /></svg>}
              />
              <ImpactCard
                delay={0.2}
                title="Content lifecycle established"
                before="No system for tracking or updating content over time"
                after="Internal content management lifecycle tracker built — started in SharePoint, later migrated to Airtable — and adopted across the program"
                icon={<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>}
              />
            </div>
          </div>
        </section>

        {/* Highlight Moment */}
        <section className="bg-dark py-[120px] text-cream max-[900px]:py-20 max-[600px]:py-14 max-[600px]:px-5">
          <div className="mx-auto max-w-[720px] px-12 text-center max-[900px]:px-6">
            <Reveal className="mb-6 text-[10px] uppercase tracking-[4px] text-gold">Highlight Moment</Reveal>
            <Reveal
              as="h2"
              delay={0.1}
              className="mb-6 font-serif text-[clamp(40px,5vw,64px)] font-bold leading-none tracking-[-2px]"
            >
              When the gap became{" "}
              <em className="font-normal italic text-gold">
                the deliverable
              </em>
              .
            </Reveal>
            <Reveal
              as="p"
              delay={0.2}
              className="mx-auto max-w-[640px] text-[15px] leading-[1.85] text-text-muted"
            >
              Midway through the project, it became clear the content problem
              wasn&apos;t just about what existed — it was about what would
              happen after launch. There was no system for tracking, updating, or
              owning content at scale across 96 countries. Rather than flag it as
              a risk and move on, we built one. The content management lifecycle
              tracker started as a SharePoint list and evolved into an Airtable
              system adopted across the program. The tool outlasted the project.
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
                heading="Legal compliance is non-negotiable"
                body="We built experiences for GDPR countries that had to be reverted because they hadn't been vetted through Workforce Council. The lesson: compliance review isn't a final step — it has to happen before you build, not after."
              />
              <ReflectionItem
                delay={0.15}
                heading="You can't make everyone happy"
                body="Balancing the needs of country representatives against global team priorities was genuinely complicated. It required sustained communication, a willingness to compromise, and the clarity to know when a decision had to be made anyway."
              />
              <ReflectionItem
                delay={0.2}
                heading="Localization is a design problem"
                body="Handling language variables was harder than expected. Showing both languages on a page made them unwieldy. AI translation posed real legal risk if benefits information was misrepresented. There's no easy answer — and that tension needs to be designed for, not around."
              />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

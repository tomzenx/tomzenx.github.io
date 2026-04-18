import type { Metadata } from "next";
import Image from "next/image";
import { Nav } from "@/components/layout/nav";
import { Footer } from "@/components/layout/footer";
import { Reveal } from "@/components/ui/reveal";
import { ParallaxImage } from "@/components/ui/parallax-image";
import { BeforeAfter } from "@/components/ui/before-after";

export const metadata: Metadata = {
  title: "Onboarding a New Hiring Platform — Tommy Truong",
  description:
    "When a global hiring platform changed overnight, clarity became the product.",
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

export default function HiringPlatformCaseStudy() {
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
                Onboarding a New Hiring Platform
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
                Onboarding a New
                <br />
                <em className="font-normal italic text-gold">
                  Hiring Platform
                </em>
              </Reveal>
              <Reveal
                as="p"
                delay={0.2}
                className="mx-auto mb-10 max-w-[560px] text-base leading-[1.8] text-text-muted"
              >
                When a global hiring platform changed overnight, clarity became
                the product.
              </Reveal>
              <Reveal delay={0.3}>
                <div className="mx-auto flex max-w-[540px] gap-px bg-dark-border max-[900px]:max-w-full max-[900px]:flex-col">
                  <StatCard label="Year" value="2025" />
                  <StatCard label="Role" value="Lead Product Designer" />
                  <StatCard label="Process" value="End-to-end" />
                </div>
              </Reveal>
            </div>
          </div>
          <Reveal direction="scale" delay={0.4}>
            <div className="mx-auto mt-16 max-w-[1100px] px-12 max-[900px]:px-6 max-[600px]:px-5">
              <Image
                src="/assets/cs-hiring-overview/ui-preview.webp"
                alt="Hiring platform UI overview"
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
                <StatCard
                  label="Users"
                  value="Recruiters, Hiring Managers, Interviewers"
                />
                <StatCard
                  label="Scope"
                  value="Training + Process + Platform onboarding"
                />
                <StatCard
                  label="Platforms"
                  value="Adobe Experience Manager → ServiceNow"
                />
              </div>
            </Reveal>
            <Reveal
              as="p"
              delay={0.2}
              className="text-[15px] leading-[1.85] text-text-muted"
            >
              Cisco was transitioning its global recruiting platform from Avature
              to Phenom — affecting every recruiter, hiring manager, and
              interviewer across the organization. I was brought in to design the
              onboarding experience: centralized training, role-based content,
              and a platform that could handle the chaos of a live migration —
              and did.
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
                  <em className="font-normal italic text-gold">Fragmented</em>{" "}
                  systems, fractured trust.
                </Reveal>
                <Reveal
                  as="p"
                  delay={0.2}
                  className="text-[15px] leading-[1.85] text-text-muted"
                >
                  The information employees needed to navigate the transition was
                  scattered across multiple SharePoint sites, email threads, and
                  undocumented tribal knowledge. There was no single source of
                  truth — and the stakes were high. A confused recruiter means a
                  delayed hire.
                </Reveal>
              </div>
              <div className="flex flex-col gap-3">
                <Reveal delay={0.15}>
                  <Callout>Information everywhere</Callout>
                </Reveal>
                <Reveal delay={0.2}>
                  <Callout>No single source of truth</Callout>
                </Reveal>
                <Reveal delay={0.25}>
                  <Callout>High confusion during transition</Callout>
                </Reveal>
                <Reveal delay={0.3}>
                  <Callout danger>Risk to hiring pipeline</Callout>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        {/* Parallax break */}
        <ParallaxImage
          src="/assets/cs-hiring-overview/hiring_parallax_bg.webp"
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
              The project had no shortage of opinions about what to build. We
              scoped it to three measurable outcomes so every design decision had
              something to answer to.
            </Reveal>
            <div className="grid grid-cols-3 gap-6 max-[900px]:grid-cols-1">
              <GoalCard
                delay={0.1}
                title="Centralize resources"
                description="One destination for everything — training, workflows, frequently asked questions, and role-specific guidance."
                icon={<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="m16 6 4 14" /><path d="M12 6v14" /><path d="M8 8v12" /><path d="M4 4v16" /></svg>}
              />
              <GoalCard
                delay={0.15}
                title="Reduce confusion & support tickets"
                description="Design that answered questions before they were asked, reducing load on human resources support channels."
                icon={<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="4"/><path d="m4.9 4.9 4.2 4.2"/><path d="m14.8 14.8 4.3 4.3"/><path d="m14.8 9.2 4.3-4.3"/><path d="m4.9 19.1 4.2-4.2"/></svg>}
              />
              <GoalCard
                delay={0.2}
                title="Ensure seamless transition"
                description="Zero disruption at go-live. Employees were equipped and confident on day one."
                icon={<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="6" cy="19" r="3" /><path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15" /><circle cx="18" cy="5" r="3" /></svg>}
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
              None of these were surprises — they were the environment. Good
              design meant accounting for them from day one rather than working
              around them later.
            </Reveal>
            <div className="grid grid-cols-3 gap-6 max-[900px]:grid-cols-1">
              <ConstraintCard
                delay={0.1}
                title="Short runway"
                description="Launch was weeks away when the project kicked off. Design, content, and development had to move simultaneously with no room for iteration cycles."
                icon={<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><line x1="10" x2="14" y1="2" y2="2" /><line x1="12" x2="15" y1="14" y2="11" /><circle cx="12" cy="14" r="8" /></svg>}
              />
              <ConstraintCard
                delay={0.15}
                title="Delayed content"
                description="Training materials and process documentation were still being written while the platform was being designed — requiring templates that could hold incomplete states gracefully."
                icon={<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 22h14" /><path d="M5 2h14" /><path d="M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22" /><path d="M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2" /></svg>}
              />
              <ConstraintCard
                delay={0.2}
                title="Platform migration"
                description="Moving from Adobe Experience Manager to ServiceNow mid-project meant building for a platform the development team had never touched — limiting what was technically possible and forcing simpler UI decisions."
                icon={<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><line x1="22" x2="2" y1="12" y2="12" /><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z" /><line x1="6" x2="6.01" y1="16" y2="16" /><line x1="10" x2="10.01" y1="16" y2="16" /></svg>}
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
              <em className="font-normal italic text-gold">
                Role-based clarity
              </em>{" "}
              at every entry point.
            </Reveal>
            <Reveal
              as="p"
              delay={0.2}
              className="mb-12 max-w-[640px] text-[15px] leading-[1.85] text-text-muted"
            >
              A role-based onboarding hub with curated training, workflows, and
              resources — designed so each user only ever saw what they needed.
              No noise. No guesswork.
            </Reveal>
            <div className="grid grid-cols-3 gap-6 max-[900px]:grid-cols-1">
              <ConstraintCard
                delay={0.1}
                title="Designed for roles, not systems"
                description="Each user type got a tailored entry point — removing irrelevant information and letting them focus on what mattered to their workflow."
                icon={<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>}
              />
              <ConstraintCard
                delay={0.15}
                title="Reducing cognitive overload"
                description="Dense paragraphs buried in SharePoint became scannable sections, numbered steps, and clear hierarchy. Less was more."
                icon={<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M11 12H3"/><path d="M16 6H3"/><path d="M16 18H3"/><path d="M21 12h-6"/></svg>}
              />
              <ConstraintCard
                delay={0.2}
                title="Designing for speed & scale"
                description="Reusable templates allowed faster implementation and handled incomplete content gracefully — critical when copy was still arriving right up to launch."
                icon={<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" /></svg>}
              />
            </div>
          </div>
        </section>

        {/* Parallax break */}
        <ParallaxImage
          src="/assets/cs-hiring-overview/hiring_parallax_bg.webp"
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
              <em className="font-normal italic text-gold">ServiceNow</em>
            </Reveal>
            <div className="flex flex-col gap-4">
              <PlatformRow
                delay={0.1}
                challenge="Platform limitations on custom UI"
                response="Simplified the UI to what the platform could reliably support"
              />
              <PlatformRow
                delay={0.15}
                challenge="First-time development team on ServiceNow"
                response="Reduced complexity to protect development timelines"
              />
              <PlatformRow
                delay={0.2}
                challenge="Limited component flexibility"
                response="Prioritized reliability over visual polish"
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
              Every project hits moments where the right move isn&apos;t
              obvious. These were ours — and why we made the calls we did.
            </Reveal>
            <div className="flex flex-col gap-8">
              <DecisionStory
                delay={0.1}
                title="Lean into constraints, don't fight them"
                situation="ServiceNow's limited component library made it tempting to push for workarounds and custom builds to match the original design vision."
                call="We chose to design within what the platform could reliably do — simplifying the interface rather than compounding the technical risk that was already there."
                outcome="We didn't ship on time and there were technical delays, but keeping the design simple meant we mitigated as many issues as we could. A simpler design that partially works beats a richer design that doesn't work at all."
              />
              <DecisionStory
                delay={0.15}
                title="Open lines of communication and updates both ways"
                situation="Content owners kept deferring decisions — sending placeholder copy, unfinished workflows, and half-written frequently asked questions as launch approached."
                call="Instead of waiting, we established regular check-ins that kept stakeholders informed on design and development process while giving them a structured space to surface blockers and make content decisions before they became launch risks."
                outcome="This broke the logjam. Stakeholders stopped optimizing for completeness and started making real calls — and design had the context it needed to keep moving in parallel."
              />
              <DecisionStory
                delay={0.2}
                title="Design for incomplete states from the start"
                situation="Content was still being written during design. Early templates assumed full content — which meant they broke visually the moment real copy arrived."
                call="Every template was redesigned to be content-agnostic: layouts that looked intentional whether a section had two items or ten, and gracefully handled missing fields. We also provided content guidelines and character counts for each component so that copy arrived already shaped to fit the design — no last-minute reformatting required."
                outcome="This removed a whole category of end-stage fixes and gave the development team stable, predictable components to build against."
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
              The shift wasn&apos;t just visual — it changed how people found
              information, got help, and experienced the transition.
            </Reveal>
            <div className="grid grid-cols-3 gap-6 max-[900px]:grid-cols-1">
              <ImpactCard
                delay={0.1}
                title="Single destination"
                before="Information scattered across five tools"
                after="Single role-based destination for every user type"
                icon={<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" /><circle cx="12" cy="10" r="3" /></svg>}
              />
              <ImpactCard
                delay={0.15}
                title="Fewer support requests"
                before="Human resources support channels flooded during transition"
                after="Reduced dependency on support — answers built into the experience"
                icon={<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 17 13.5 8.5 8.5 13.5 2 7" /><polyline points="16 17 22 17 22 11" /></svg>}
              />
              <ImpactCard
                delay={0.2}
                title="Zero disruption at launch"
                before="High anxiety heading into go-live"
                after="Employees confident and equipped on day one"
                icon={<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>}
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
              When things{" "}
              <em className="font-normal italic text-gold">
                didn&apos;t go as planned
              </em>
              .
            </Reveal>
            <Reveal
              as="p"
              delay={0.2}
              className="mx-auto mb-12 max-w-[640px] text-[15px] leading-[1.85] text-text-muted"
            >
              The main site wasn&apos;t ready on launch day. Rather than delay
              or push forward with a broken experience, I built a fully mirrored
              backup on SharePoint overnight — same structure, same content,
              fully functional. Employees never knew anything was wrong.
            </Reveal>
          </div>
          <div className="mx-auto max-w-[1100px] px-12 max-[900px]:px-6">
            <Reveal delay={0.3}>
              <BeforeAfter
                beforeSrc="/assets/cs-hiring-overview/sharepoint-screen-capture.webp"
                afterSrc="/assets/cs-hiring-overview/servicenow-screen-capture.webp"
                beforeLabel="SharePoint backup"
                afterLabel="ServiceNow"
                alt="Platform comparison"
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
                heading="Design within constraints"
                body="Limitations sharpen thinking. The best solutions in this project came from working with what was possible, not fighting for what was ideal."
              />
              <ReflectionItem
                delay={0.15}
                heading="Simplicity scales better than complexity"
                body="Every time we reduced friction for one user, it reduced it for all of them."
              />
              <ReflectionItem
                delay={0.2}
                heading="Stakeholder alignment is part of the product"
                body="The deliverable wasn't just the site. It was the shared clarity we built along the way."
              />
            </div>
          </div>
        </section>

        {/* Next Project */}
        <section className="bg-dark py-16 text-center text-cream max-[600px]:px-5">
          <div className="mx-auto max-w-[720px] px-12 max-[900px]:px-6">
            <p className="mb-3 text-[10px] uppercase tracking-[4px] text-gold">
              Next project
            </p>
            <a
              href="/consolidating-ciscos-benefits-experience"
              className="font-serif text-[24px] font-bold text-cream no-underline transition-colors hover:text-gold"
            >
              Consolidating Cisco&apos;s Benefits Experience &rarr;
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

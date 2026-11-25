import type { Metadata } from "next";
import { Nav } from "@/components/layout/nav";
import { Footer } from "@/components/layout/footer";
import { PageHero } from "@/components/ui/page-hero";
import type { MetaItem } from "@/components/ui/meta-block";
import { SectionHeading } from "@/components/ui/section-heading";
import { Prose } from "@/components/ui/prose";
import { BeforeAfter } from "@/components/ui/before-after";
import { Insight } from "@/components/case-study/insight";
import { PointList, type PointItem } from "@/components/case-study/point-list";
import { DetailList, type DetailItem } from "@/components/case-study/detail-list";
import { CaseStudyPager } from "@/components/case-study/case-study-pager";
import { NumberHook } from "@/components/case-study/number-hook";
import { PinnedFigure } from "@/components/case-study/pinned-figure";

const SLUG = "onboarding-a-new-hiring-platform";
const TITLE = "Onboarding a new hiring platform";
const LEDE = "When a global hiring platform changed overnight, clarity became the product.";
const OG_DESCRIPTION =
  "Led the onboarding experience for Cisco’s global ATS migration. When the main site wasn’t ready on launch day, a SharePoint backup was live by morning.";
// A1 swap (project-spec § 13): when ui-preview-3840.webp lands, change HERO_IMAGE only.
// OG/Twitter stay on the 1920 file (width/height below).
const HERO_IMAGE = "/assets/cs-hiring-overview/ui-preview.webp";
const OG_IMAGE = "/assets/cs-hiring-overview/ui-preview.webp";
const HERO_ALT =
  "Cisco hiring onboarding hub: a video intro and guidance cards for hiring leaders, interviewers, and other roles.";

export const metadata: Metadata = {
  title: `${TITLE} — Tommy Truong`,
  description: LEDE,
  alternates: { canonical: `/work/${SLUG}` },
  openGraph: {
    type: "article",
    siteName: "Tommy Truong",
    title: TITLE,
    description: OG_DESCRIPTION,
    url: `/work/${SLUG}`,
    images: [{ url: OG_IMAGE, width: 1920, height: 1080, alt: HERO_ALT }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: OG_DESCRIPTION,
    images: [{ url: OG_IMAGE, alt: HERO_ALT }],
  },
};

// Hero Year/Role/Process + Overview Users/Scope/Platforms, merged (project-spec § 3.3 rule 3).
const meta: MetaItem[] = [
  { label: "Year", value: "2025" },
  { label: "Role", value: "Lead Product Designer" },
  { label: "Process", value: "End-to-end" },
  { label: "Users", value: "Recruiters, Hiring Managers, Interviewers" },
  { label: "Scope", value: "Training + Process + Platform onboarding" },
  {
    label: "Platforms",
    value:
      "Avature → Phenom (recruiting), Adobe Experience Manager → ServiceNow (onboarding site)",
  },
];

const goals: PointItem[] = [
  {
    title: "Centralize resources",
    body: "One destination for everything — training, workflows, frequently asked questions, and role-specific guidance.",
  },
  {
    title: "Reduce confusion & support tickets",
    body: "Design that answered questions before they were asked, reducing load on human resources support channels.",
  },
  {
    title: "Ensure seamless transition",
    body: "Employees were equipped and confident on day one.",
  },
];

const constraints: PointItem[] = [
  {
    title: "Short runway",
    body: "Launch was weeks away when the project kicked off. Design, content, and development had to move simultaneously with no room for iteration cycles.",
  },
  {
    title: "Delayed content",
    body: "Training materials and process documentation were still being written while the platform was being designed — requiring templates that could hold incomplete states gracefully.",
  },
  {
    title: "Platform migration",
    body: "Moving from Adobe Experience Manager to ServiceNow mid-project meant building for a platform the development team had never touched — limiting what was technically possible and forcing simpler UI decisions.",
  },
];

const solution: PointItem[] = [
  {
    title: "Designed for roles, not systems",
    body: "Each user type got a tailored entry point — removing irrelevant information and letting them focus on what mattered to their workflow.",
  },
  {
    title: "Reducing cognitive overload",
    body: "Dense paragraphs buried in SharePoint became scannable sections, numbered steps, and clear hierarchy. Less was more.",
  },
  {
    title: "Designing for speed & scale",
    body: "Reusable templates allowed faster implementation and handled incomplete content gracefully — critical when copy was still arriving right up to launch.",
  },
];

const platform: DetailItem[] = [
  {
    parts: [
      { label: "Challenge", body: "Platform limitations on custom UI" },
      { label: "Response", body: "Simplified the UI to what the platform could reliably support" },
    ],
  },
  {
    parts: [
      { label: "Challenge", body: "First-time development team on ServiceNow" },
      { label: "Response", body: "Reduced complexity to protect development timelines" },
    ],
  },
  {
    parts: [
      { label: "Challenge", body: "Limited component flexibility" },
      { label: "Response", body: "Prioritized reliability over visual polish" },
    ],
  },
];

const decisions: DetailItem[] = [
  {
    title: "Lean into constraints, don’t fight them",
    parts: [
      {
        label: "Situation",
        body: "ServiceNow’s limited component library made it tempting to push for workarounds and custom builds to match the original design vision.",
      },
      {
        label: "Decision",
        body: "We chose to design within what the platform could reliably do — simplifying the interface rather than compounding the technical risk that was already there.",
      },
      {
        label: "Outcome",
        body: "We didn’t ship on time and there were technical delays, but keeping the design simple meant we mitigated as many issues as we could. A simpler design that partially works beats a richer design that doesn’t work at all.",
      },
    ],
  },
  {
    title: "Open lines of communication",
    parts: [
      {
        label: "Situation",
        body: "Two platforms migrating in parallel — the hiring platform and the corporate web platform. Blockers in one stalled the other, and weekly status meetings were too slow to keep up.",
      },
      {
        label: "Decision",
        body: "We opened a direct line to stakeholders and surfaced every blocker the moment it appeared — no batching, no waiting for the next standup.",
      },
      {
        label: "Outcome",
        body: "Issues moved to remedy in hours, not weeks. Neither migration waited on the other.",
      },
    ],
  },
  {
    title: "Design for incomplete states from the start",
    parts: [
      {
        label: "Situation",
        body: "Content was still being written during design. Early templates assumed full content — which meant they broke visually the moment real copy arrived.",
      },
      {
        label: "Decision",
        body: "We redesigned every template to look intentional with two items or ten, and to handle missing fields. We also provided content guidelines and character counts for each component, so copy arrived already shaped to fit.",
      },
      {
        label: "Outcome",
        body: "This removed a whole category of end-stage fixes and gave the development team stable, predictable components to build against.",
      },
    ],
  },
];

const impact: DetailItem[] = [
  {
    title: "Single destination",
    parts: [
      { label: "Before", body: "Information scattered across five tools" },
      { label: "After", body: "Single role-based destination for every user type" },
    ],
  },
  {
    title: "Fewer support requests",
    parts: [
      { label: "Before", body: "Human resources support channels flooded during transition" },
      {
        label: "After",
        body: "Reduced dependency on support — answers built into the experience",
      },
    ],
  },
  {
    title: "Confident on day one",
    parts: [
      { label: "Before", body: "High anxiety heading into go-live" },
      { label: "After", body: "Employees confident and equipped on day one" },
    ],
  },
];

const reflection: PointItem[] = [
  {
    title: "Design within constraints",
    body: "Limitations sharpen thinking. The best solutions in this project came from working with what was possible, not fighting for what was ideal.",
  },
  {
    title: "Simplicity scales better than complexity",
    body: "Every time we reduced friction for one user, it reduced it for all of them.",
  },
  {
    title: "Stakeholder alignment is part of the product",
    body: "The deliverable wasn’t just the site. It was the shared clarity we built along the way.",
  },
];

// M4 (DD § 3.25): the pan reuses the BeforeAfter "after" capture. No new asset.
const PAN_SRC = "/assets/cs-hiring-overview/servicenow-screen-capture.webp";
const PAN_ALT =
  "Cisco’s Hiring Support Hub on ServiceNow: an intro video at the top, then guidance cards for every role."; // COPY: HP-1 pending Tommy
const PAN_CAPTION =
  "Below the intro, the hub splits by role, so each person sees what matters to their workflow."; // COPY: HP-2 pending Tommy

const chapter = "px-quiet-gutter pt-quiet-section";

export default function HiringPlatformCaseStudy() {
  return (
    <>
      <Nav />
      <main id="main-content" className="flex-1" data-study="hiring">
        <article>
          <PageHero
            breadcrumb={[
              { label: "Home", href: "/" },
              { label: "Work", href: "/#work" },
            ]}
            eyebrow="Cisco"
            title={TITLE}
            lede={LEDE}
            meta={meta}
            image={{
              src: HERO_IMAGE,
              alt: HERO_ALT,
              caption:
                "The onboarding hub gave each role, from hiring leaders to interviewers, its own entry point.",
            }}
          />

          <section id="overview" aria-labelledby="overview-heading" className={chapter}>
            <SectionHeading id="overview-heading" title="Overview" />
            <Prose className="mt-12">
              <p>
                Cisco was moving its global recruiting platform from Avature to Phenom, and every
                recruiter, hiring manager, and interviewer was affected. I owned the onboarding
                experience: centralized training and role-based content. It lived on a site that
                was moving too, from Adobe Experience Manager to ServiceNow, mid-project.
              </p>
            </Prose>
          </section>

          <section id="problem" aria-labelledby="problem-heading" className={chapter}>
            <SectionHeading
              id="problem-heading"
              eyebrow="The problem"
              title="Five tools. One confused recruiter."
            />
            <Prose className="mt-12">
              <p>
                The information employees needed to navigate the transition was scattered across
                multiple SharePoint sites, email threads, and undocumented tribal knowledge. There
                was no single source of truth — and the stakes were high.
              </p>
              <ul role="list">
                <li>Information everywhere</li>
                <li>No single source of truth</li>
                <li>High confusion during transition</li>
                <li>
                  <strong>Risk to hiring pipeline</strong>
                </li>
              </ul>
            </Prose>
          </section>

          <Insight>A confused recruiter means a delayed hire.</Insight>

          {/* Full pt after the Insight's py: the extra air is the intended pause (spec). */}
          <section id="goals" aria-labelledby="goals-heading" className={chapter}>
            <SectionHeading
              id="goals-heading"
              eyebrow="Goals"
              title="What success looked like."
              intro="The project had no shortage of opinions about what to build. We scoped it to three measurable outcomes so every design decision had something to answer to."
            />
            <PointList items={goals} className="mt-12" />
          </section>

          <section id="constraints" aria-labelledby="constraints-heading" className={chapter}>
            <SectionHeading
              id="constraints-heading"
              eyebrow="Constraints"
              title="Short runway. Late content. A new platform."
              intro="None of these were surprises — they were the environment. Good design meant accounting for them from day one rather than working around them later."
            />
            <PointList items={constraints} className="mt-12" />
          </section>

          <section id="solution" aria-labelledby="solution-heading" className={chapter}>
            <SectionHeading
              id="solution-heading"
              eyebrow="Solution"
              title="Role-based clarity at every entry point."
              intro="A role-based onboarding hub with curated training, workflows, and resources — designed so each user only ever saw what they needed. No noise. No guesswork."
            />
            <PointList items={solution} className="mt-12" />
            {/* M4: the hub, hero → role cards. Last child of §solution; pins only at ≥1069×700 (component). */}
            <PinnedFigure
              src={PAN_SRC}
              width={2398}
              height={1926}
              effect={{ type: "pan" }}
              plate
              alt={PAN_ALT}
              caption={PAN_CAPTION}
              className="mb-0"
            />
          </section>

          <section id="platform" aria-labelledby="platform-heading" className={chapter}>
            <SectionHeading
              id="platform-heading"
              eyebrow="Platform"
              title="Designing within ServiceNow"
            />
            <DetailList items={platform} partsLayout="columns" className="mt-12" />
          </section>

          <section id="key-decisions" aria-labelledby="key-decisions-heading" className={chapter}>
            <SectionHeading
              id="key-decisions-heading"
              eyebrow="Key decisions"
              title="How we navigated ambiguity."
              intro="Every project hits moments where the right move isn’t obvious. These were ours — and why we made the calls we did."
            />
            <DetailList items={decisions} className="mt-12" />
          </section>

          {/* M3 (DD § 3.24): own block between Key decisions and Highlight. No heading, not a <section>. */}
          <NumberHook
            variant="timeline"
            start={{
              eyebrow: "Launch day", // COPY: HH-1 pending Tommy
              line: "The main site wasn’t ready.", // COPY: HH-2 pending Tommy
            }}
            middle={{
              label: "Overnight", // COPY: HH-3 pending Tommy
            }}
            end={{
              eyebrow: "By morning", // COPY: HH-4 pending Tommy
              line: "A SharePoint backup was live.", // COPY: HH-5 pending Tommy
            }}
          />

          {/* T2: Highlight before Impact. The page's one tint band (DD § 1.10); the hook's py supplies the gap above. */}
          <section
            id="highlight"
            aria-labelledby="highlight-heading"
            className="bg-quiet-study-tint px-quiet-gutter py-quiet-section"
          >
            <SectionHeading
              id="highlight-heading"
              eyebrow="Highlight moment"
              title="When things didn’t go as planned."
            />
            <Prose className="mt-12">
              <p>
                The main site wasn’t ready on launch day. Rather than delay or push forward with a
                broken experience, I built a fully mirrored backup on SharePoint overnight — same
                structure, same content, fully functional.
              </p>
            </Prose>
            {/* BeforeAfter is its own Reveal figure: no outer Reveal (DD § 3.19). No caption (CH-9). */}
            <BeforeAfter
              beforeSrc="/assets/cs-hiring-overview/sharepoint-screen-capture.webp"
              afterSrc={PAN_SRC}
              beforeLabel="SharePoint backup"
              afterLabel="ServiceNow"
              alt="Platform comparison"
              className="mb-0"
            />
          </section>

          <section id="impact" aria-labelledby="impact-heading" className={chapter}>
            <SectionHeading
              id="impact-heading"
              eyebrow="Impact"
              title="What it moved."
              intro="The shift wasn’t just visual — it changed how people found information, got help, and experienced the transition."
            />
            <DetailList items={impact} layout="grid" className="mt-12" />
          </section>

          <section
            id="reflection"
            aria-labelledby="reflection-heading"
            className={`${chapter} pb-quiet-section`}
          >
            <SectionHeading
              id="reflection-heading"
              eyebrow="Reflection"
              title="What this taught me."
            />
            <PointList items={reflection} layout="stack" className="mt-12" />
          </section>
        </article>

        <CaseStudyPager currentSlug={SLUG} />
      </main>
      <Footer />
    </>
  );
}

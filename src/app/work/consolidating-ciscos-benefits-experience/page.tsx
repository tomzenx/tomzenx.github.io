import type { Metadata } from "next";
import { Nav } from "@/components/layout/nav";
import { Footer } from "@/components/layout/footer";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { Prose } from "@/components/ui/prose";
import { PointList, type PointItem } from "@/components/case-study/point-list";
import { DetailList, type DetailItem } from "@/components/case-study/detail-list";
import { CaseStudyPager } from "@/components/case-study/case-study-pager";
import { NumberHook } from "@/components/case-study/number-hook";
import { PinnedFigure } from "@/components/case-study/pinned-figure";

const SLUG = "consolidating-ciscos-benefits-experience";
const PATH = `/work/${SLUG}`;
const TITLE = "Consolidating Cisco’s benefits experience";
const LEDE =
  "When 80,000 employees across 96 countries can’t find their benefits, the experience is the problem.";
const OG_DESCRIPTION =
  "Benefits content spread across AEM, SharePoint, vendor sites, and PDFs. One new benefits experience, live in 11 priority countries and rolling out to all 96.";
// A1 swap: when the 3840w collage lands, change HERO_IMAGE only (hero + M5 follow).
const HERO_IMAGE = "/assets/cs-global-benefits/cisco_benefits-collage.webp";
// Share card stays on the 1920 × 1080 source, independent of HERO_IMAGE.
const OG_IMAGE = "/assets/cs-global-benefits/cisco_benefits-collage.webp";
const HERO_ALT =
  "Cisco Benefits portal: the country selector, a Singapore country page, and global benefit spotlights.";

// Iteration 2 copy (project-spec § 5.1). Writer-suggested, not yet approved.
// Accuracy rule: 11 are live; 96 is only ever the total. Never imply 96 live.
const HOOK_EYEBROW = "Phase 1"; // COPY: BH-1 pending Tommy
const HOOK_CONTEXT = "of 96"; // COPY: BH-2 pending Tommy
const HOOK_CAPTION =
  "Live in 11 priority countries and rolling out to all 96."; // COPY: BH-3 pending Tommy
const ZOOM_ALT =
  "Cisco Benefits portal, zoomed to the country selector: “Explore your country-specific benefits” with a country dropdown."; // COPY: BP-1 pending Tommy
const ZOOM_CAPTION =
  "Global programs sit at the top level, and the selector routes employees to country-specific content."; // COPY: BP-2 pending Tommy

export const metadata: Metadata = {
  title: `${TITLE} — Tommy Truong`,
  description: LEDE,
  alternates: { canonical: PATH },
  openGraph: {
    type: "article",
    siteName: "Tommy Truong",
    title: TITLE,
    description: OG_DESCRIPTION,
    url: PATH,
    images: [{ url: OG_IMAGE, width: 1920, height: 1080, alt: HERO_ALT }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: OG_DESCRIPTION,
    images: [{ url: OG_IMAGE, alt: HERO_ALT }],
  },
};

const goals: PointItem[] = [
  {
    title: "Centralize benefits information",
    body: "One clean, navigable destination for all benefits content — no more hunting across platforms.",
  },
  {
    title: "Surface country-specific content",
    body: "Employees find what applies to them — not a wall of global information with no clear path to their region.",
  },
  {
    title: "Support global and local initiatives",
    body: "A shared structure flexible enough to serve global programs and country-specific initiatives without duplicating work.",
  },
];

const constraints: PointItem[] = [
  {
    title: "Volume of content",
    body: "The sheer amount of content across 96 countries — each with its own structure, format, and level of completeness — made standardization the hardest part of the project.",
  },
  {
    title: "Finding subject matter experts",
    body: "Content owners varied by country and were often difficult to identify, reach, or hold accountable — making structured stakeholder coordination essential.",
  },
  {
    title: "Country nuances",
    body: "Legal, cultural, and structural differences across 96 markets meant no two countries could be treated identically — every template had to flex without breaking.",
  },
];

const solution: PointItem[] = [
  {
    title: "Templated approach",
    body: "Consistent layouts across all countries streamlined design, content production, and development — critical given the timeline and volume involved.",
  },
  {
    title: "Global and local architecture",
    body: "A shared structure that surfaced global programs at the top level while routing employees to country-specific content without friction.",
  },
  {
    title: "Phased rollout",
    body: "Phase 1 launched with 11 countries — enough to stress-test the template at scale before committing the full program to a single approach.",
  },
];

const platform: DetailItem[] = [
  {
    parts: [
      {
        label: "Challenge",
        body: "Content spread across Adobe Experience Manager, SharePoint, vendor sites, and PDFs, with no unified ownership",
      },
      {
        label: "Response",
        body: "Defined a central portal as the single source of truth, with Adobe Experience Manager as the primary delivery layer",
      },
    ],
  },
  {
    parts: [
      {
        label: "Challenge",
        body: "Content varying in format, freshness, and completeness across countries",
      },
      {
        label: "Response",
        body: "Created content templates and guidelines to standardize structure before production began",
      },
    ],
  },
  {
    parts: [
      {
        label: "Challenge",
        body: "Adobe Experience Manager limitations for country-level customization and localization",
      },
      {
        label: "Response",
        body: "Built functional pages as a stopgap while exploring future technologies like ServiceNow and Adobe Experience Manager out-of-the-box localization",
      },
    ],
  },
];

const decisions: DetailItem[] = [
  {
    title: "Templates as a forcing function",
    parts: [
      {
        label: "Situation",
        body: "With 96 countries, wildly varying content, and a tight timeline, custom design solutions for each market were never realistic. But committing to a single template felt like it would fail the countries with the most nuance.",
      },
      {
        label: "Decision",
        body: "We built a templated system with defined flex zones — consistent layout and structure across all countries, with space for regional content. This aligned design, content, and development on a single system instead of negotiating country by country.",
      },
      {
        label: "Outcome",
        body: "The template held. Consistency came from the structure, not from forcing every country into the same content. It dramatically reduced design and development effort per country while still accommodating real regional differences.",
      },
    ],
  },
  {
    title: "Phase 1: eleven countries, not ninety-six",
    parts: [
      {
        label: "Situation",
        body: "Stakeholders wanted global coverage fast. The temptation was to launch everything at once — but at this scale, a flawed approach deployed to 96 countries is a very expensive mistake.",
      },
      {
        label: "Decision",
        body: "We scoped Phase 1 to 11 countries. Enough to stress-test the template against real content variation, surface edge cases, and validate the approach before scaling. It gave us a feedback loop before the full program committed.",
      },
      {
        label: "Outcome",
        body: "Phase 1 surfaced localization and content ownership gaps that would have compounded badly at full scale. Catching them in 11 countries made them manageable — and set the program up for a more confident rollout in subsequent phases.",
      },
    ],
  },
];

const impact: DetailItem[] = [
  {
    title: "Single destination",
    parts: [
      {
        label: "Before",
        body: "Benefits scattered across intranet articles, SharePoint, Adobe Experience Manager, vendor sites, and PDFs",
      },
      {
        label: "After",
        body: "One central portal, consistently branded, navigable, and current, now live in 11 priority countries",
      },
    ],
  },
  {
    title: "Content brought current",
    parts: [
      { label: "Before", body: "Outdated, unmanaged content with no clear ownership" },
      {
        label: "After",
        body: "Updated content aligned with Cisco’s AI initiative — the portal became the anchor for the company’s benefits communication strategy",
      },
    ],
  },
  {
    title: "Content lifecycle established",
    parts: [
      { label: "Before", body: "No system for tracking or updating content over time" },
      {
        label: "After",
        body: "Internal content management lifecycle tracker built — started in SharePoint, later migrated to Airtable — and adopted across the program",
      },
    ],
  },
];

const reflections: PointItem[] = [
  {
    title: "Legal compliance is non-negotiable",
    body: "We built experiences for GDPR countries that had to be reverted because they hadn’t been vetted through Workforce Council. The lesson: compliance review isn’t a final step — it has to happen before you build, not after.",
  },
  {
    title: "You can’t make everyone happy",
    body: "Balancing the needs of country representatives against global team priorities was genuinely complicated. It required sustained communication, a willingness to compromise, and the clarity to know when a decision had to be made anyway.",
  },
  {
    title: "Localization is a design problem",
    body: "Handling language variables was harder than expected. Showing both languages on a page made them unwieldy. AI translation posed real legal risk if benefits information was misrepresented. There’s no easy answer — and that tension needs to be designed for, not around.",
  },
];

const chapter = "px-quiet-gutter pt-quiet-section";

export default function CiscoBenefitsCaseStudy() {
  return (
    <>
      <Nav />
      <main id="main-content" className="flex-1" data-study="benefits">
        <article>
          <PageHero
            breadcrumb={[
              { label: "Home", href: "/" },
              { label: "Work", href: "/#work" },
            ]}
            eyebrow="Cisco"
            title={TITLE}
            lede={LEDE}
            meta={[
              { label: "Year", value: "2024–2025" },
              { label: "Role", value: "Lead Product Designer" },
              { label: "Process", value: "End-to-end" },
              { label: "Users", value: "Employees (80,000+)" },
              {
                label: "Scope",
                value: "Global benefits experience for 96 countries, rolled out in phases",
              },
              {
                label: "Platforms",
                value: "Adobe Experience Manager, SharePoint & ServiceNow",
              },
            ]}
            image={{
              src: HERO_IMAGE,
              alt: HERO_ALT,
              plate: true,
              caption:
                "One portal for Cisco benefits, with a country selector that routes employees to what applies to them.",
            }}
          />

          <section id="overview" aria-labelledby="overview-heading" className={chapter}>
            <SectionHeading id="overview-heading" title="Overview" />
            <Prose className="mt-12">
              <p>
                Cisco supports employees across 96 countries — but benefits information was
                scattered across intranet articles, SharePoint pages, Adobe Experience Manager,
                vendor sites, and PDFs with inconsistent formatting, varying freshness, and no
                shared standard. I was brought in to design a unified portal with a single brand
                and web structure that worked for global programs and country-specific initiatives
                alike, and could scale as the program expanded.
              </p>
            </Prose>
          </section>

          <section id="problem" aria-labelledby="problem-heading" className={chapter}>
            <SectionHeading
              id="problem-heading"
              eyebrow="The problem"
              title="96 countries. Scattered content. Zero owners."
            />
            <Prose className="mt-12">
              <p>
                Content sat in Adobe Experience Manager, SharePoint, vendor sites, and PDFs, each
                with different formatting, different owners, and no shared standard. Employees
                couldn’t find what applied to them, and human resources had no reliable way to keep
                it current.
              </p>
              <ul role="list">
                <li>Information fragmented across sites and PDFs</li>
                <li>96 countries, no consistent experience</li>
                <li>Content outdated and unmanaged</li>
                <li>
                  <strong>No content ownership or lifecycle</strong>
                </li>
              </ul>
            </Prose>
          </section>

          <section id="goals" aria-labelledby="goals-heading" className={chapter}>
            <SectionHeading
              id="goals-heading"
              eyebrow="Goals"
              title="What success looked like."
              intro="With 96 countries and 80,000 employees in scope, we needed clear outcomes to keep every decision anchored. Three goals shaped everything we built."
            />
            <PointList items={goals} className="mt-12" />
          </section>

          <section id="constraints" aria-labelledby="constraints-heading" className={chapter}>
            <SectionHeading
              id="constraints-heading"
              eyebrow="Constraints"
              title="No two countries alike."
              intro="The scale of this project introduced constraints that couldn’t be designed around — only designed with."
            />
            <PointList items={constraints} className="mt-12" />
          </section>

          <section id="solution" aria-labelledby="solution-heading" className={chapter}>
            <SectionHeading
              id="solution-heading"
              eyebrow="Solution"
              title="One structure, built to flex."
              intro="A templated portal that gave every country a consistent experience while leaving room for the regional nuance that made each market unique."
            />
            <PointList items={solution} className="mt-12" />
            {/* M5: push in on the country selector (Solution point 2). Origin measured on the 1920 source. */}
            <PinnedFigure
              src={HERO_IMAGE}
              width={1920}
              height={1080}
              effect={{ type: "zoom", scale: 1.15, origin: [37, 60] }}
              plate
              alt={ZOOM_ALT}
              caption={ZOOM_CAPTION}
              className="mb-0"
            />
          </section>

          <section id="platform" aria-labelledby="platform-heading" className={chapter}>
            <SectionHeading
              id="platform-heading"
              eyebrow="Platform"
              title="Designing within AEM & SharePoint"
            />
            <DetailList items={platform} partsLayout="columns" className="mt-12" />
          </section>

          <section id="key-decisions" aria-labelledby="key-decisions-heading" className={chapter}>
            <SectionHeading
              id="key-decisions-heading"
              eyebrow="Key decisions"
              title="How we navigated ambiguity."
              intro="At global scale, every decision has downstream consequences. These were the calls that shaped the project."
            />
            <DetailList items={decisions} className="mt-12" />
          </section>

          {/* M2: pays off decision 2. Counts to 11, never past it; 96 is context only. */}
          <NumberHook
            variant="count"
            value={11}
            from={0}
            eyebrow={HOOK_EYEBROW}
            context={HOOK_CONTEXT}
            caption={HOOK_CAPTION}
            grid={{ total: 96, filled: 11 }}
          />

          {/* The page's one study-tint band (the hook supplies the gap above). Text only. */}
          <section
            id="highlight"
            aria-labelledby="highlight-heading"
            className="bg-quiet-study-tint px-quiet-gutter py-quiet-section"
          >
            <SectionHeading
              id="highlight-heading"
              eyebrow="Highlight moment"
              title="When the gap became the deliverable."
            />
            <Prose className="mt-12">
              <p>
                Midway through, the bigger problem revealed itself — no one would own the content
                after launch. Across 96 countries, there was no system for tracking, updating, or
                retiring pages.
              </p>
              <p>
                So I built one. A SharePoint list became an Airtable system the program still uses
                as each phase rolls out.
              </p>
            </Prose>
          </section>

          <section id="impact" aria-labelledby="impact-heading" className={chapter}>
            <SectionHeading
              id="impact-heading"
              eyebrow="Impact"
              title="What it moved."
              intro="The shift wasn’t just visual — it changed how employees found benefits information and how the organization managed it going forward."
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
            <PointList items={reflections} layout="stack" className="mt-12" />
          </section>
        </article>

        <CaseStudyPager currentSlug={SLUG} />
      </main>
      <Footer />
    </>
  );
}

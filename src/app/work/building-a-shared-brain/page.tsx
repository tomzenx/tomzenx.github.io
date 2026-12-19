import type { Metadata } from "next";
import { Nav } from "@/components/layout/nav";
import { Footer } from "@/components/layout/footer";
import { PageHero } from "@/components/ui/page-hero";
import { Prose } from "@/components/ui/prose";
import {
  ComponentDocDiagram,
  EnforcementDiagram,
  IncidentDiagram,
  ReferenceDiagram,
  TeamDiagram,
  TeamRosterDiagram,
} from "./diagrams";
import socialImage from "./assets/shared-brain-social.png";

const TITLE = "Building a shared brain";
const DECK =
  "Four other designers build in one collaborative prototype, always up to date. A team of AI agents keeps the work consistent, and a Figma handoff failure changed how it brings in design context.";
const URL = "/work/building-a-shared-brain";
const IMAGE_ALT = "A hand-drawn illustration of a shared knowledge hub and its related repositories.";

export const metadata: Metadata = {
  title: `${TITLE} — Tommy Truong`,
  description: DECK,
  alternates: { canonical: URL },
  robots: {
    index: false,
    follow: false,
    googleBot: { index: false, follow: false },
  },
  openGraph: {
    type: "article",
    siteName: "Tommy Truong",
    title: TITLE,
    description: DECK,
    url: URL,
    images: [{ url: socialImage.src, width: 1200, height: 630, alt: IMAGE_ALT }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DECK,
    images: [{ url: socialImage.src, alt: IMAGE_ALT }],
  },
};

const heading = "mx-auto max-w-quiet-prose text-quiet-h2 text-balance";

export default function SharedBrainPage() {
  return (
    <>
      <Nav />
      <main id="main-content" tabIndex={-1} className="flex-1">
        <article className="bg-quiet-canvas pb-quiet-section font-quiet text-quiet-ink">
          <PageHero
            title="A shared design practice starts with trustworthy references."
            lede="A Figma handoff failed when incomplete context was mistaken for the design."
          >
            <TeamDiagram />
          </PageHero>
          <section aria-labelledby="project-context" className="px-quiet-gutter pt-quiet-section">
            <h2 id="project-context" className={heading}>One collaborative prototype, always up to date</h2>
            <Prose className="mt-12">
              <p>Without shared rules, each designer’s build could drift from the design system.</p>
              <p>Four other designers build in one collaborative prototype that is always up to date. I was its sole lead for architecture, development, documentation, and onboarding.</p>
              <p>Initial system established in one month, then improved over six months.</p>
              <p>The result: four designers work from the same prototype, and its design-system rules are checked on every build.</p>
            </Prose>
          </section>

          <section aria-labelledby="the-team" className="px-quiet-gutter pt-quiet-section">
            <h2 id="the-team" className={heading}>One orchestrator, six specialists</h2>
            <Prose className="mt-12">
              <p>Dexter is the main orchestrator agent, the one that coordinates the others. It is also the one agent that knows every skill in the repo, so anyone working through the system who does not yet know everything in it can call on Dexter to help facilitate their work. Dexter is also the planner. A person points at Dexter and talks through the task, and Dexter comes back with questions until the task is understood. Together they agree the criteria, then Dexter hands each part to the right specialist, passes their findings along, and keeps the loop running until the work passes. People still set direction and approve the plan.</p>
              <p>Each agent is a short written brief: one job, what it may read, whether it may change anything, the shape of its report, and who it hands off to. Every run uses the same briefs in the same order, so the work comes out a consistent shape.</p>
            </Prose>
            <TeamRosterDiagram />
            <Prose>
              <p>The reviewers report; they do not fix. Dexter grades the build against the criteria agreed in planning, and blocking findings go back to the Engineer. The loop repeats until the build scores 8 out of 10 or higher with nothing blocking. Routine follow-up gets a focused pass; new or major work gets every check in order.</p>
            </Prose>
          </section>

          <section aria-labelledby="enforced" className="px-quiet-gutter pt-quiet-section">
            <h2 id="enforced" className={heading}>The design system, enforced</h2>
            <Prose className="mt-12">
              <p>The Brand Guardian checks that every color, text style, radius, and space in the build binds to a design-system token, meaning a named design-system value instead of a hand-set one. For each violation it names the token that should be used. It never invents one; a missing token goes back to the design system instead.</p>
              <p>The Component Scout works reuse-first. Before anything is built by hand, it checks whether a published component already exists, and flags any shared piece that was rebuilt instead of reused.</p>
            </Prose>
            <EnforcementDiagram />
          </section>

          <section aria-labelledby="component-docs" className="px-quiet-gutter pt-quiet-section">
            <h2 id="component-docs" className={heading}>Every component gets a markdown file</h2>
            <Prose className="mt-12">
              <p>Agents cannot use a component they cannot read about. So every component has its own markdown file: what it is for, its props and variants, its named layers, every variant state with a link to the design, and what to do and not do.</p>
              <p>Where a slot holds a published component, the file names it. The Engineer instantiates that component instead of rebuilding it, and the Scout has less to catch.</p>
            </Prose>
            <ComponentDocDiagram />
          </section>

          <section aria-labelledby="the-failure" className="px-quiet-gutter pt-quiet-section">
            <h2 id="the-failure" className={heading}>When metadata replaced design</h2>
            <Prose className="mt-12">
              <p>Figma’s frame exceeded its context limit. Sparse metadata omitted design, copy, and assets. Treating it as reference, the build invented a hero, statistic card, and content cards, an implementation error, not a styling mismatch.</p>
            </Prose>
            <IncidentDiagram />
          </section>

          <section aria-labelledby="the-decision" className="px-quiet-gutter pt-quiet-section">
            <h2 id="the-decision" className={heading}>Retrieve design before building</h2>
            <Prose className="mt-12">
              <p>With metadata only, inspect visible child regions and retrieve full design context in batches. Build from references; compare live screenshots for order, grids, copy, and assets. By observation, it seems faster; time saved and defect impact remain unmeasured.</p>
            </Prose>
            <ReferenceDiagram />
          </section>

          <section aria-labelledby="human-direction" className="px-quiet-gutter pt-quiet-section">
            <h2 id="human-direction" className={heading}>Agents help; people own the decisions</h2>
            <Prose className="mt-12">
              <p>People set direction, approve plans, and resolve conflicts. Agents coordinate the work; they do not approve it. Accessibility is a scoped check, not blanket certification.</p>
            </Prose>
          </section>
        </article>
      </main>
      <Footer />
    </>
  );
}

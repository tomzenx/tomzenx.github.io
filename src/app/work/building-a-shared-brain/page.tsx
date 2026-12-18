import type { Metadata } from "next";
import { Nav } from "@/components/layout/nav";
import { Footer } from "@/components/layout/footer";
import { PageHero } from "@/components/ui/page-hero";
import { Prose } from "@/components/ui/prose";
import {
  AgentWorkflowDiagram,
  IncidentDiagram,
  ReferenceDiagram,
  TeamDiagram,
} from "./diagrams";
import socialImage from "./assets/shared-brain-social.png";

const TITLE = "Building a shared brain";
const DECK =
  "Four other designers use one shared prototype daily. A Figma handoff failure changed how I bring design context into AI-assisted work.";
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
            <h2 id="project-context" className={heading}>One prototype, shared daily</h2>
            <Prose className="mt-12">
              <p>Four other designers use one shared prototype daily. I was its sole lead for architecture, development, documentation, and onboarding.</p>
              <p>Initial system established in one month, then improved over six months.</p>
            </Prose>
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
              <p>People set direction, approve plans, and resolve conflicts. Agents coordinate the work; they do not approve it.</p>
            </Prose>
            <AgentWorkflowDiagram />
            <Prose>
              <p>Full Preflight is a separate, broad review for new or major work, or on request. Routine follow-up is a focused Design Reviewer audit; Design Taste is optional. Accessibility is a scoped visual pass, not blanket certification. Add motion and responsive checks when relevant.</p>
            </Prose>
          </section>
        </article>
      </main>
      <Footer />
    </>
  );
}

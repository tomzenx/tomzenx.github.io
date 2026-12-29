import type { Metadata } from "next";
import { Nav } from "@/components/layout/nav";
import { Footer } from "@/components/layout/footer";
import { PageHero } from "@/components/ui/page-hero";
import { Prose } from "@/components/ui/prose";
import { CaseStudyPager } from "@/components/case-study/case-study-pager";
import {
  IncompleteStatesDiagram,
  TangledSourcesDiagram,
} from "./diagrams";
import { HubRolesDiagram } from "./role-views";

const SLUG = "onboarding-a-new-hiring-platform";
const TITLE = "Onboarding a new hiring platform";
const LEDE = "While the hiring platform moved, hiring information had no single home.";
const OG_DESCRIPTION =
  "Led the onboarding experience for Cisco’s global recruiting platform migration. When the main site wasn’t ready on launch day, a SharePoint backup was ready overnight.";
const OG_IMAGE = "/assets/cs-hiring-overview/hub-sketch.webp";
const HERO_ALT =
  "A wireframe of the onboarding hub: a content area above one card each for recruiters, hiring managers, and interviewers.";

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

const heading = "mx-auto max-w-quiet-prose text-quiet-h2 text-balance";
const section = "px-quiet-gutter pt-quiet-section";

export default function HiringPlatformCaseStudy() {
  return (
    <>
      <Nav />
      <main id="main-content" tabIndex={-1} className="flex-1" data-study="hiring">
        <article className="bg-quiet-canvas pb-quiet-section font-quiet text-quiet-ink">
          <PageHero
            breadcrumb={[
              { label: "Home", href: "/" },
              { label: "Work", href: "/#work" },
            ]}
            eyebrow="Cisco"
            title={TITLE}
            lede={LEDE}
          />
          <section id="problem" aria-labelledby="problem-heading" className={section}>
            <h2 id="problem-heading" className={heading}>
              Hiring information had no single home
            </h2>
            <Prose className="mt-12">
              <p>
                There was no centralized place for information about hiring. People got it in bits
                and pieces: SharePoint sites for leaders and recruiters, separate SharePoint sites
                for hiring managers, email threads, document repositories, and sites around the
                internet.
              </p>
              <p>
                Two moves made it worse. The recruiting platform was moving from Avature to Phenom,
                and the onboarding site from Adobe Experience Manager to ServiceNow. With no one
                place to update, a change had to be made in many places at once.
              </p>
            </Prose>
            <TangledSourcesDiagram />
          </section>

          <section id="role" aria-labelledby="role-heading" className={section}>
            <h2 id="role-heading" className={heading}>
              Owning onboarding for everyone in the hiring process
            </h2>
            <Prose className="mt-12">
              <p>
                Every recruiter, hiring manager, and interviewer was affected by the move to Phenom.
              </p>
              <p>
                I owned the onboarding experience for all of them. My work was the onboarding
                information, not the Avature to Phenom migration itself.
              </p>
              <p>
                I designed one onboarding hub with training, workflows, and resources for each
                role, all at one address.
              </p>
            </Prose>
            <HubRolesDiagram />
          </section>

          <section id="tradeoffs" aria-labelledby="tradeoffs-heading" className={section}>
            <h2 id="tradeoffs-heading" className={heading}>
              What ServiceNow gave us, and what it cost
            </h2>
            <Prose className="mt-12">
              <p>
                <strong>What it gave us.</strong> Personalization. ServiceNow let us tailor
                components, pages, and navigation from HR management system (HRMS) data, so each
                person saw only what they needed. We had not had access to this capability before.
              </p>
              <p>
                <strong>What it cost us.</strong>
              </p>
              <ul>
                <li>
                  A new platform. Setting up personalization took more testing and more time than
                  expected.
                </li>
                <li>
                  IT permissions. We needed IT to grant access, and IT was slow to hand it over, so
                  we could not get in right away.
                </li>
                <li>
                  A team still in training. The developers took onboarding lessons and courses, then
                  went straight into learning once we were in.
                </li>
                <li>
                  Quirks. ServiceNow is not standard HTML and CSS. Everything is built from
                  components, which it calls knowledge blocks and articles, and custom styling had
                  to be learned by doing.
                </li>
              </ul>
              <p>
                Limited components and a team new to the platform made it tempting to push for
                custom builds. We chose to design within what ServiceNow could reliably do,
                simplifying the interface instead of adding to the technical risk.
              </p>
            </Prose>
          </section>

          <section id="states" aria-labelledby="states-heading" className={section}>
            <h2 id="states-heading" className={heading}>
              Designing for content that was not finished yet
            </h2>
            <Prose className="mt-12">
              <p>
                Content was still being written during design. Early templates assumed full
                content, so they broke the moment real copy arrived.
              </p>
              <p>
                We redesigned every template to work with two items or ten, and to
                handle missing fields. We also gave each component content guidelines and
                character counts, so copy arrived already shaped to fit.
              </p>
            </Prose>
            <IncompleteStatesDiagram />
          </section>

          <section id="launch" aria-labelledby="launch-heading" className={section}>
            <h2 id="launch-heading" className={heading}>
              Near launch, new problems we were not ready for
            </h2>
            <Prose className="mt-12">
              <p>
                Everything went through change requests (CRs), and new problems kept coming up that
                we had not planned for. IT blockers and freezes got in the way. CRs were pushed out
                when we did not expect it.
              </p>
              <p>
                We adjusted our schedules and publishing times to fit the new CR timelines. We
                adjusted our request turnaround times to match.
              </p>
              <p>
                We did not ship on time. Keeping the design simple helped us contain the
                issues.
              </p>
            </Prose>
          </section>

          <section id="backup" aria-labelledby="backup-heading" className={section}>
            <h2 id="backup-heading" className={heading}>
              A backup was ready because the design was current
            </h2>
            <Prose className="mt-12">
              <p>
                The main site was not ready on launch day. Rather than delay or push forward with a
                broken experience, I stood up a mirrored backup on SharePoint overnight, with the
                same structure and the same content, fully functional.
              </p>
              <p>
                That was possible because the team had kept the Figma files current. Because the
                content was current, moving it from Figma into SharePoint did not hold us up.
              </p>
              <p>
                It is a practice we built on purpose: keep Figma updated to match what is live,
                for situations like this.
              </p>
            </Prose>
          </section>

          <section id="closing" aria-labelledby="closing-heading" className={section}>
            <h2 id="closing-heading" className={heading}>
              What held up
            </h2>
            <Prose className="mt-12">
              <p>
                The platforms changed, but people still needed one place to look. What held up under
                the delays was the design: simple enough to build on a platform we were still
                learning, and kept current enough that a backup could stand in for it.
              </p>
            </Prose>
          </section>
        </article>

        <CaseStudyPager currentSlug={SLUG} />
      </main>
      <Footer />
    </>
  );
}

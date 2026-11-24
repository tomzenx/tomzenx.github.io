import type { Metadata } from "next";
import { Nav } from "@/components/layout/nav";
import { Footer } from "@/components/layout/footer";
import { PageHero } from "@/components/ui/page-hero";
import { Prose } from "@/components/ui/prose";
import { SectionHeading } from "@/components/ui/section-heading";
import { PointList } from "@/components/case-study/point-list";
import { disciplines, projects } from "@/lib/data";

const TITLE = "About — Tommy Truong";
const DESCRIPTION =
  "Product designer with 13 years of Cisco work, leading design for People, Policy, and Purpose platforms, including a benefits experience for 80,000+ employees.";
// OG card reuses the Hiring hero (same image as the site default); alt stays single-sourced in data.ts.
const hiring = projects.find((p) => p.slug === "onboarding-a-new-hiring-platform")!;
const OG_IMAGE = hiring.image;
const OG_IMAGE_ALT = hiring.alt;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/about" },
  openGraph: {
    type: "profile",
    siteName: "Tommy Truong",
    url: "/about",
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: OG_IMAGE, width: 1920, height: 1080, alt: OG_IMAGE_ALT }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: OG_IMAGE, alt: OG_IMAGE_ALT }],
  },
};

// P4: hidden disciplines stay in data.ts; JSON-LD knowsAbout mirrors this filter.
const visibleDisciplines = disciplines
  .filter((d) => !d.hidden)
  .map((d) => ({ title: d.name, body: d.desc }));

export default function AboutPage() {
  return (
    <>
      <Nav />
      <main id="main-content" className="flex-1">
        <PageHero title="I design for the hard stuff." />

        <section aria-label="Bio" className="px-quiet-gutter pt-quiet-section">
          <Prose>
            <p>
              I’ve designed for Cisco for 13 years. I started in graphic, presentation, and email
              design, and moved into product design six years ago. That start in communication
              design still shapes how I work: I think about how things look and how they land.
            </p>
            <p>
              Since then, I’ve led design for Cisco’s People, Policy, and Purpose platforms,
              including a benefits experience built for 80,000+ employees across 96 countries. The
              work comes with complexity, stakeholder pressure, and tight timelines. I design for
              the person on the other end.
            </p>
            <p>
              I think in systems and tell stories. I turn what a team sees in its head into
              something a room can read.
            </p>
          </Prose>
        </section>

        <section
          aria-labelledby="what-i-do"
          className="px-quiet-gutter pt-quiet-section pb-quiet-section"
        >
          {/* No intro paragraph: at quiet-lg the heading widens to the grid so their left edges align (DD § 4). */}
          <SectionHeading id="what-i-do" title="What I do." className="quiet-lg:max-w-quiet-content" />
          <PointList
            layout="grid"
            columns={visibleDisciplines.length === 4 ? 2 : 3}
            headingLevel="h3"
            items={visibleDisciplines}
            className="mt-12"
          />
        </section>
      </main>
      <Footer />
    </>
  );
}

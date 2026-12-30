/** Contact links: nav, footer, JSON-LD. One source of truth. */
export const contact = {
  email: "tomzenx@gmail.com",
  linkedin: "https://linkedin.com/in/tomzenx",
  resume: "/assets/tommy-resume.pdf",
} as const;

export type Project = {
  slug: string;
  /** Sentence case (T8). */
  title: string;
  /** Company label above the tile title. */
  eyebrow: string;
  /** Tile summary, one or two sentences. */
  summary: string;
  /** Role · year, under the tile summary. */
  meta?: string;
  image: string;
  alt: string;
  href: string;
  /**
   * Study-accent scope key (DD § 1.10). The tile renders it as `data-study`
   * on its <article>; each case-study page hard-codes the same key on <main>.
   * Adding a study: three primitives + one `[data-study]` block in
   * globals.css + this union. Zero component edits.
   */
  study: "hiring" | "benefits" | "brain";
  /** @deprecated KEEP permanently: the frozen `next-case-study.tsx` reads it (tabled case study). */
  num: string;
  /** @deprecated KEEP permanently: the frozen `next-case-study.tsx` reads it (tabled case study). */
  category: string;
};

/** Listed case studies, in display order (homepage cards, sitemap). The tabled case study is unlisted (direct URL only, noindex). */
export const projects: Project[] = [
  {
    slug: "onboarding-a-new-hiring-platform",
    title: "Onboarding a new hiring platform",
    eyebrow: "Cisco",
    summary:
      "Onboarding for a global hiring-platform migration, with an overnight backup when the main site wasn’t ready.",
    meta: "Lead Product Designer · 2025",
    image: "/assets/cs-hiring-overview/hub-sketch.webp",
    alt: "A wireframe of the onboarding hub: a content area above one card each for recruiters, hiring managers, and interviewers.",
    href: "/work/onboarding-a-new-hiring-platform",
    study: "hiring",
    num: "01",
    category: "Enterprise UX · Cisco",
  },
  {
    slug: "consolidating-ciscos-benefits-experience",
    title: "Consolidating Cisco’s benefits experience",
    eyebrow: "Cisco",
    summary:
      "A new benefits experience and template system, live in 11 countries and rolling out to all 96.",
    meta: "Lead Product Designer · 2024–2025",
    image: "/assets/cs-global-benefits/cisco_benefits-collage.webp",
    alt: "Cisco Benefits portal: the country selector, a Singapore country page, and global benefit spotlights.",
    href: "/work/consolidating-ciscos-benefits-experience",
    study: "benefits",
    num: "02",
    category: "Enterprise UX · Cisco",
  },
  {
    slug: "building-a-shared-brain",
    title: "Building a shared brain",
    eyebrow: "AI-assisted design",
    summary:
      "A team of AI agents keeps one collaborative prototype consistent for four other designers, and a Figma handoff failure changed how it brings in design context.",
    meta: "Sole lead · architecture, development, documentation, onboarding",
    image: "/assets/cs-shared-brain/agent-team.webp",
    alt: "Diagram: people direct Dexter, the orchestrator, which coordinates agents that prepare, build, and review the work.",
    href: "/work/building-a-shared-brain",
    study: "brain",
    num: "03",
    category: "AI-assisted design",
  },
];

export type Discipline = {
  name: string;
  desc: string;
  /** Hidden from /about and JSON-LD `knowsAbout` (P4). */
  hidden?: boolean;
};

export const disciplines: Discipline[] = [
  {
    name: "Product design",
    desc: "From an ambiguous brief to a shipped product.",
  },
  {
    name: "Design systems",
    desc: "Component libraries, tokens, and templates that teams build on.",
  },
  {
    name: "Data interfaces",
    desc: "Data-rich screens that make dense information easy to read and act on.",
  },
  {
    name: "Investor Materials",
    desc: "Pitch decks and board presentations designed to make complex ideas land — fast.",
    hidden: true,
  },
  {
    name: "User research",
    desc: "Usability studies and synthesis that test an idea before it gets built.",
  },
  {
    name: "Print & Presentation",
    desc: "Layout and editorial design that carries the same story across every medium.",
    hidden: true,
  },
];

export type TestimonialFragment =
  | { text: string }
  | { text: string; strong: true };

export type Testimonial = {
  fragments: TestimonialFragment[];
  name: string;
  role: string;
  avatar: string;
  /** Shown on the homepage (P2). */
  featured?: boolean;
};

/** Plain quote text: fragments joined, `strong` emphasis dropped. */
export const quoteText = (t: Testimonial) =>
  t.fragments.map((f) => f.text).join("");

/** Featured voices render on the homepage in this order (P2). */
export const testimonials: Testimonial[] = [
  {
    fragments: [
      { text: "We call working with Tommy " },
      { text: "‘magic’", strong: true },
      {
        // Ellipsis trim approved (H-10, H-11). Never reword.
        text: "… He’s a terrific communicator, speedy, and his talent is in knowing exactly what we’re looking for, even more than we can.",
      },
    ],
    name: "Jessica Lin",
    role: "Co-founder & GP, Work-Bench",
    avatar: "/assets/referrels/jessica-lin.webp",
    featured: true,
  },
  {
    fragments: [
      { text: "He’s an " },
      { text: "amazing person to lean on", strong: true },
      { text: " — not just for his talent, but for his ability to deliver in " },
      { text: "crunch time", strong: true },
      {
        text: ". Tommy helped us from inception straight through to our acquisition.",
      },
    ],
    name: "Tim Delisle",
    role: "Co-Founder and CEO, Datalogue",
    avatar: "/assets/referrels/tim-delisle.webp",
    featured: true,
  },
  {
    fragments: [
      { text: "Tommy would be an " },
      { text: "invaluable asset", strong: true },
      {
        text: " to any team. He always keeps the end-user at the center of everything he does — applying his analytical eye to ensure all assets deliver ",
      },
      { text: "maximum impact", strong: true },
      { text: "." },
    ],
    name: "Kate Naron",
    role: "Marketing Manager, Cisco",
    avatar: "/assets/referrels/kate-naron.webp",
    featured: true,
  },
  {
    fragments: [
      { text: "Tommy was able to " },
      { text: "quickly grasp", strong: true },
      {
        text: " highly complex and technical concepts and turn around illustrations that were both ",
      },
      { text: "fun and descriptive", strong: true },
      { text: " in very tight timeframes." },
    ],
    name: "Julia Geller",
    role: "Senior Product Marketing Manager, Datalogue",
    avatar: "/assets/referrels/julia-gellar.webp",
    featured: true,
  },
  {
    fragments: [
      { text: "Tommy is " },
      { text: "highly collaborative", strong: true },
      {
        text: " and integrates with a new team quickly, needing very little guidance. While building our designs he also took the time to ",
      },
      { text: "educate the team", strong: true },
      { text: " on UX best practices." },
    ],
    name: "Connor Swofford",
    role: "Head of GTM & Business Operations, Knoetic",
    avatar: "/assets/referrels/connor-swofford.webp",
    featured: true,
  },
  {
    fragments: [
      {
        text: "Tommy improves any project he touches. He’s the definition of ",
      },
      { text: "dedication", strong: true },
      { text: " — and he always delivers work that’s both " },
      { text: "beautiful and strategically sound", strong: true },
      { text: "." },
    ],
    name: "Mark Settle",
    role: "CIO & Author",
    avatar: "/assets/referrels/mark-settle.webp",
    featured: true,
  },
];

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
  /** @deprecated KEEP permanently: the frozen `next-case-study.tsx` reads it (tabled case study). */
  num: string;
  /** @deprecated KEEP permanently: the frozen `next-case-study.tsx` reads it (tabled case study). */
  category: string;
  /** @deprecated Removed in F3. */
  role: string;
  /** @deprecated Removed in F3. Substring of `title` the legacy Work section set in gold. */
  titleAccent?: string;
  /** @deprecated Removed in F3. */
  description: string;
  /** @deprecated Removed in F3. */
  cta: string;
};

/** Listed case studies, in display order (tiles, pager, sitemap). The tabled case study is unlisted (direct URL only, noindex). */
export const projects: Project[] = [
  {
    slug: "onboarding-a-new-hiring-platform",
    title: "Onboarding a new hiring platform",
    eyebrow: "Cisco",
    summary:
      "Onboarding for a global hiring-platform migration, with an overnight backup when the main site wasn't ready.", // COPY: AR-3 pending Tommy
    meta: "Product Designer · 2025", // COPY: AR-4 pending Tommy
    image: "/assets/cs-hiring-overview/ui-preview.webp",
    alt: "Cisco hiring onboarding hub: a video intro and guidance cards for hiring leaders, interviewers, and other roles.",
    href: "/work/onboarding-a-new-hiring-platform",
    num: "01",
    category: "Enterprise UX · Cisco",
    role: "Product Designer · Cisco · 2013–Present",
    titleAccent: "hiring platform",
    description:
      "Led the onboarding experience for Cisco's global ATS migration. Zero disruption at go-live — and when the main site failed on launch day, a full mirror went live by morning.",
    cta: "Read case study →",
  },
  {
    slug: "consolidating-ciscos-benefits-experience",
    title: "Consolidating Cisco's benefits experience",
    eyebrow: "Cisco",
    summary:
      "A new benefits experience and template system, live in 11 countries and rolling out to all 96.", // COPY: AR-2 pending Tommy
    meta: "Product Designer · 2024–2025", // COPY: AR-4 pending Tommy
    image: "/assets/cs-global-benefits/cisco_benefits-collage.webp",
    alt: "Cisco Benefits portal: the country selector, a Singapore country page, and global benefit spotlights.",
    href: "/work/consolidating-ciscos-benefits-experience",
    num: "02",
    category: "Enterprise UX · Cisco",
    role: "Product Designer · Cisco · 2013–Present",
    titleAccent: "Cisco's",
    description:
      "Three fragmented platforms. 80,000+ employees across 96 countries. One portal, one source of truth — and a content lifecycle system built to outlast the project.",
    cta: "Read case study →",
  },
];

export type Client = { name: string; logo: string; scale?: number };

export const clients: Client[] = [
  { name: "Alice", logo: "/assets/logos/logo_alice.webp", scale: 0.88 },
  { name: "Backtrace", logo: "/assets/logos/logo_backtrace.webp", scale: 1.15 },
  { name: "BigID", logo: "/assets/logos/logo_bigid.webp", scale: 1.08 },
  { name: "Borneo", logo: "/assets/logos/logo_borneo.webp", scale: 0.9 },
  { name: "Bridgr", logo: "/assets/logos/logo_bridgr.webp" },
  { name: "Catalyst", logo: "/assets/logos/logo_catalyst.webp" },
  { name: "Datalogue", logo: "/assets/logos/logo_datalogue.webp" },
  { name: "Encoded", logo: "/assets/logos/logo_encoded.webp", scale: 1.1 },
  { name: "FireHydrant", logo: "/assets/logos/logo_firehydrant.webp" },
  { name: "Inscopix", logo: "/assets/logos/logo_inscopix.webp", scale: 1.15 },
  { name: "Pillar Tech", logo: "/assets/logos/logo_pillartech.webp" },
  { name: "Seva", logo: "/assets/logos/logo_seva.webp", scale: 0.92 },
  { name: "Seven Hill VC", logo: "/assets/logos/logo_sevenhillvc.webp", scale: 1.12 },
  { name: "Shockwave", logo: "/assets/logos/logo_shockwave.webp" },
  { name: "Socure", logo: "/assets/logos/logo_socure.webp", scale: 1.25 },
  { name: "Spirl", logo: "/assets/logos/logo_spirl.webp" },
  { name: "Tive", logo: "/assets/logos/logo_tive.webp", scale: 1.1 },
  { name: "Twine", logo: "/assets/logos/logo_twine.webp", scale: 0.9 },
  { name: "VibeBio", logo: "/assets/logos/logo_vibebio.webp", scale: 0.92 },
  { name: "Work-Bench", logo: "/assets/logos/logo_work-bench.webp", scale: 0.88 },
];

export type Discipline = {
  /** @deprecated Removed in F3. */
  num: string;
  name: string;
  desc: string;
  /** Hidden from /about and JSON-LD `knowsAbout` (P4). */
  hidden?: boolean;
};

export const disciplines: Discipline[] = [
  {
    num: "01",
    name: "Product design",
    desc: "From an ambiguous brief to a shipped product.",
  },
  {
    num: "02",
    name: "Design systems",
    desc: "Component libraries, tokens, and templates that teams build on.",
  },
  {
    num: "03",
    name: "Data interfaces",
    desc: "Data-rich screens that make dense information easy to read and act on.",
  },
  {
    num: "04",
    name: "Investor Materials",
    desc: "Pitch decks and board presentations designed to make complex ideas land — fast.",
    hidden: true,
  },
  {
    num: "05",
    name: "User research",
    desc: "Usability studies and synthesis that test an idea before it gets built.",
  },
  {
    num: "06",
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
        text: "… He's a terrific communicator, speedy, and his talent is in knowing exactly what we're looking for, even more than we can.",
      },
    ],
    name: "Jessica Lin",
    role: "Co-founder & GP, Work-Bench",
    avatar: "/assets/referrels/jessica-lin.webp",
    featured: true,
  },
  {
    fragments: [
      { text: "He's an " },
      { text: "amazing person to lean on", strong: true },
      { text: " — not just for his talent, but for his ability to deliver in " },
      { text: "crunch time", strong: true },
      {
        text: ". Tommy helped us from inception straight through to our acquisition.",
      },
    ],
    name: "Tim Delisle",
    role: "CEO, 514 · Prev VP Data Engineering, Nike",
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
    role: "Director of Product Marketing, GLG",
    avatar: "/assets/referrels/julia-gellar.webp",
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
    role: "GTM & Product Leader",
    avatar: "/assets/referrels/connor-swofford.webp",
  },
  {
    fragments: [
      {
        text: "Tommy improves any project he touches. He's the definition of ",
      },
      { text: "dedication", strong: true },
      { text: " — and he always delivers work that's both " },
      { text: "beautiful and strategically sound", strong: true },
      { text: "." },
    ],
    name: "Mark Settle",
    role: "CIO & Author",
    avatar: "/assets/referrels/mark-settle.webp",
    featured: false,
  },
];

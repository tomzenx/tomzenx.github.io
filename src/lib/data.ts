export type Project = {
  num: string;
  slug: string;
  category: string;
  role: string;
  title: string;
  /** Substring of `title` rendered in italic gold accent. */
  titleAccent?: string;
  description: string;
  cta: string;
  image: string;
  alt: string;
  href: string;
};

export const projects: Project[] = [
  {
    num: "01",
    slug: "onboarding-a-new-hiring-platform",
    category: "Enterprise UX · Cisco",
    role: "Product Designer · Cisco · 2013–Present",
    title: "Onboarding a New Hiring Platform",
    titleAccent: "Hiring Platform",
    description:
      "Led the onboarding experience for Cisco's global ATS migration. Zero disruption at go-live — and when the main site failed on launch day, a full mirror went live by morning.",
    cta: "Read case study →",
    image: "/assets/cs-hiring-overview/ui-preview.webp",
    alt: "Hiring Platform UI",
    href: "/work/onboarding-a-new-hiring-platform",
  },
  {
    num: "02",
    slug: "consolidating-ciscos-benefits-experience",
    category: "Enterprise UX · Cisco",
    role: "Product Designer · Cisco · 2013–Present",
    title: "Consolidating Cisco's Benefits Experience",
    titleAccent: "Cisco's",
    description:
      "Three fragmented platforms. 80,000+ employees across 96 countries. One portal, one source of truth — and a content lifecycle system built to outlast the project.",
    cta: "Read case study →",
    image: "/assets/cs-global-benefits/cisco_benefits-collage.webp",
    alt: "Cisco Benefits Portal",
    href: "/work/consolidating-ciscos-benefits-experience",
  },
  {
    num: "03",
    slug: "rebuilding-flux-marketing-site",
    category: "Brand & System · Flux",
    role: "Lead Designer · Freelance · 2026",
    title: "Rebuilding Flux's Marketing Site",
    titleAccent: "Flux's",
    description:
      "An engineering intelligence platform deserved a marketing surface that read the part. Brand voice, design system, and seven custom pages — built from a templated Webflow site to a code-first design system.",
    cta: "Read case study →",
    image: "/assets/cs-flux/flux-collage.webp",
    alt: "Flux marketing site collage",
    href: "/work/rebuilding-flux-marketing-site",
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

export type Discipline = { num: string; name: string; desc: string };

export const disciplines: Discipline[] = [
  {
    num: "01",
    name: "Product Design",
    desc: "End-to-end experience design — from ambiguous brief to shipped product.",
  },
  {
    num: "02",
    name: "Design Systems",
    desc: "Scalable component libraries and token-based systems built for growing teams.",
  },
  {
    num: "03",
    name: "Data Interfaces",
    desc: "Complex, data-rich UIs that make dense information legible and actionable.",
  },
  {
    num: "04",
    name: "Investor Materials",
    desc: "Pitch decks and board presentations designed to make complex ideas land — fast.",
  },
  {
    num: "05",
    name: "User Research",
    desc: "Facilitated usability studies and insight synthesis that validate before you build.",
  },
  {
    num: "06",
    name: "Print & Presentation",
    desc: "Layout and editorial design that carries the same story across every medium.",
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
};

export const testimonials: Testimonial[] = [
  {
    fragments: [
      { text: "We call working with Tommy " },
      { text: "'magic'", strong: true },
      { text: " — how he can turn any asset of ours " },
      { text: "100x better", strong: true },
      {
        text: ". He's a terrific communicator, speedy, and his talent is in knowing exactly what we're looking for, even more than we can.",
      },
    ],
    name: "Jessica Lin",
    role: "Co-founder & GP, Work-Bench",
    avatar: "/assets/referrels/jessica-lin.webp",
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
  },
];

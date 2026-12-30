import { Reveal } from "@/components/ui/reveal";
import { SkillMeter } from "@/components/home/skill-meter";

/**
 * Top five skills, picked for current hiring demand from the 2027 resume's
 * skill list. `level` is a self-assessment (1 to 5 segments) and is the one
 * value here not sourced from the resume.
 */
const skills = [
  { name: "Agentic & AI UX", level: 5 },
  { name: "Design systems", level: 5 },
  { name: "Code prototyping", level: 4 },
  { name: "Stakeholder management", level: 4 },
  { name: "Team management and development", level: 4 },
] as const;

// Skill bars cycle through the palette.
const fills = [
  "bg-quiet-g-blue",
  "bg-quiet-g-red",
  "bg-quiet-g-yellow",
  "bg-quiet-g-green",
] as const;

/** Generic bio (no employer names). Edit here. */
const bio = [
  "I’ve been making things for people to read and use for about twenty years. It started with yearbooks and newspapers, where I learned that good layout is mostly about being kind to the reader. Then came marketing: flyers, slide decks, and a lot of emails. Now it’s UX, which feels like the same job with more moving parts. I still think about how things look and how they land.",
  "Lately I’ve been focused on large global organizations, figuring out how to bring agentic AI into enterprise workflows. The problems are real and messy. I design for the person on the other end.",
  "I think in systems and tell stories. I co-manage a design and development team and have built tools that take designers from idea to coded prototype in under a week. I turn what a team sees in its head into something a room can read.",
];

/**
 * About me: one left-aligned column, 650px at most, bio first, top skills
 * underneath. Every block reveals on scroll (paragraphs, heading, each skill
 * row) and the skill bars fill segment by segment.
 */
export function AboutMe() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-quiet-nav bg-quiet-canvas px-quiet-gutter py-quiet-section"
    >
      <div className="mx-auto max-w-[650px]">
        <Reveal>
          <h2
            id="about-heading"
            className="text-[clamp(2.75rem,7vw,4.75rem)] font-bold leading-[1.02] tracking-[-0.03em] text-quiet-ink"
          >
            About me
          </h2>
        </Reveal>
        <div className="mt-8 space-y-6">
          {bio.map((text, i) => (
            <Reveal key={i} as="p" delay={i * 0.12}>
              <span className="block text-[clamp(1.1875rem,1.7vw,1.4375rem)] leading-[1.55] text-pretty text-quiet-ink-secondary">
                {text}
              </span>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <h3 className="mt-20 text-[0.8125rem] font-semibold uppercase tracking-[0.12em] text-quiet-ink-secondary">
            Things I do well
          </h3>
        </Reveal>
        <ul role="list" className="mt-3 divide-y divide-quiet-hairline">
          {skills.map((s, i) => (
            <li key={s.name}>
              <Reveal delay={i * 0.12} className="flex items-center justify-between gap-6 py-5">
                <span className="text-[clamp(1.1875rem,1.7vw,1.4375rem)] font-semibold text-quiet-ink">
                  {s.name}
                </span>
                <SkillMeter name={s.name} level={s.level} fillClass={fills[i % fills.length]} />
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

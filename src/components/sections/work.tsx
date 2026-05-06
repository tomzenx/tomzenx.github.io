"use client";

import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";
import { projects, type Project } from "@/lib/data";

type Variant = "hero" | "sibling";

function CardTitle({
  title,
  accent,
  large,
}: {
  title: string;
  accent?: string;
  large: boolean;
}) {
  const sizing = large
    ? "mb-[18px] text-[clamp(34px,3.6vw,52px)] tracking-[-1.5px]"
    : "mb-2.5 text-[22px] tracking-[-0.5px]";

  const className = cn(
    "font-serif font-bold leading-[1.05] text-cream",
    sizing,
  );

  if (!accent || !title.includes(accent)) {
    return <h3 className={className}>{title}</h3>;
  }

  const [before, after] = title.split(accent);
  return (
    <h3 className={className}>
      {before}
      <em className="font-normal italic text-gold">{accent}</em>
      {after}
    </h3>
  );
}

function ProjectCard({
  project,
  variant,
}: {
  project: Project;
  variant: Variant;
}) {
  const isHero = variant === "hero";
  const tags = project.category.split(" · ");

  return (
    <Link
      href={project.href}
      className={cn(
        "group relative block overflow-hidden rounded-md bg-dark no-underline",
        "max-[900px]:aspect-[16/10]",
        "min-[901px]:h-full",
      )}
    >
      <Image
        src={project.image}
        alt={project.alt}
        fill
        sizes={
          isHero
            ? "(max-width: 900px) 100vw, 66vw"
            : "(max-width: 900px) 100vw, 33vw"
        }
        className="object-cover scale-[1.04] brightness-[0.85] transition-[transform,filter] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-100 group-hover:brightness-[0.7]"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-black/[0.78] transition-colors duration-300 group-hover:bg-black/[0.86]"
      />

      <div
        className={cn(
          "absolute inset-0 flex flex-col justify-between text-cream",
          isHero ? "p-12 max-[600px]:p-7" : "p-7 max-[600px]:p-6",
        )}
      >
        <div className="flex flex-wrap gap-2.5">
          <span className="rounded-full border border-gold bg-black/20 px-3.5 py-1.5 text-[10px] uppercase tracking-[2.5px] text-gold backdrop-blur-md">
            {project.num}
          </span>
          {tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-cream/40 bg-black/20 px-3.5 py-1.5 text-[10px] uppercase tracking-[2.5px] text-cream backdrop-blur-md"
            >
              {tag}
            </span>
          ))}
        </div>

        <div>
          <CardTitle
            title={project.title}
            accent={project.titleAccent}
            large={isHero}
          />
          <p
            className={cn(
              "text-cream/90",
              isHero
                ? "mb-7 max-w-[620px] text-base leading-[1.7]"
                : "mb-3.5 text-[13px] leading-[1.6]",
            )}
          >
            {project.description}
          </p>
          <div
            className={cn(
              "flex items-center justify-between gap-4 border-t border-cream/20",
              isHero ? "pt-5" : "pt-3.5",
            )}
          >
            <span
              className={cn(
                "uppercase text-cream/75",
                isHero
                  ? "flex items-center gap-3.5 text-[11px] tracking-[2px]"
                  : "text-[9px] tracking-[1.8px]",
              )}
            >
              {isHero ? (
                <>
                  <span>Tommy Truong</span>
                  <span
                    aria-hidden
                    className="h-[3px] w-[3px] rounded-full bg-gold"
                  />
                  <span>{project.role}</span>
                </>
              ) : (
                project.role
              )}
            </span>
            <span
              className={cn(
                "inline-flex items-center font-semibold uppercase text-gold",
                isHero
                  ? "gap-3 text-[11px] tracking-[3px]"
                  : "gap-2 text-[9px] tracking-[2.5px]",
              )}
            >
              {isHero ? "Read case study" : "Read"}
              <span
                aria-hidden
                className="inline-block text-base transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-2"
              >
                →
              </span>
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}

export function Work() {
  const hero =
    projects.find((p) => p.slug === "rebuilding-flux-marketing-site") ??
    projects[0];
  const siblings = projects.filter((p) => p.slug !== hero.slug);

  return (
    <section
      id="work"
      className="bg-cream py-[120px] max-[900px]:py-20 max-[600px]:py-16 max-[600px]:px-5"
    >
      <div className="mx-auto max-w-[1320px] px-12 max-[900px]:px-6">
        <Reveal
          direction="left"
          className="mb-16 flex items-center gap-4 text-[10px] uppercase tracking-[4px] text-gold-label"
        >
          Chapter 02 — Work
          <span className="h-px flex-1 bg-gold-light" />
        </Reveal>

        <div className="mb-12 max-[900px]:mb-10">
          <Reveal
            as="h2"
            className="mb-3.5 font-serif text-[length:var(--font-size-section)] font-bold leading-none tracking-[var(--tracking-section)]"
          >
            Three case studies.
            <br />
            <em className="font-normal italic text-gold-muted">All shipped.</em>
          </Reveal>
          <Reveal
            direction="up"
            delay={0.1}
            as="p"
            className="max-w-[560px] text-base leading-[1.65] text-text-body"
          >
            A decade of enterprise UX, brand systems, and shipped product —
            distilled into three.
          </Reveal>
        </div>

        <Reveal direction="scale" delay={0.2}>
          <div className="grid gap-6 min-[901px]:min-h-[760px] min-[901px]:grid-cols-[2fr_1fr] max-[900px]:grid-cols-1">
            <ProjectCard project={hero} variant="hero" />
            <div className="grid gap-6 min-[901px]:grid-rows-2 max-[900px]:contents">
              {siblings.map((p) => (
                <ProjectCard key={p.slug} project={p} variant="sibling" />
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

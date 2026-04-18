"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Reveal } from "@/components/ui/reveal";
import { projects } from "@/lib/data";

function ProjectCard({
  project,
}: {
  project: (typeof projects)[number];
}) {
  return (
    <Link
      href={project.href}
      className="group relative block aspect-[4/3] overflow-hidden bg-dark no-underline max-[900px]:aspect-[16/10]"
    >
      <Image
        src={project.image}
        alt={project.alt}
        fill
        className="object-cover transition-all duration-800 ease-[cubic-bezier(0.16,1,0.3,1)] scale-[1.06] brightness-[0.45] saturate-[0.7] group-hover:scale-100 group-hover:brightness-[0.3] group-hover:saturate-50"
      />
      <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/90 via-black/20 to-transparent p-10 max-[600px]:p-6">
        <div className="mb-3 text-[10px] uppercase tracking-[3px] text-gold">
          {project.num} — {project.category}
        </div>
        <div className="mb-2.5 font-serif text-[length:var(--font-size-card-title)] font-bold leading-[1.1] tracking-[var(--tracking-card)] text-cream max-[600px]:text-[22px]">
          {project.title}
        </div>
        <div className="mb-3 text-[10px] uppercase tracking-[2px] text-text-cream-muted/75">
          {project.role}
        </div>
        <div className="max-h-0 overflow-hidden text-[13px] leading-[1.65] text-text-cream-muted opacity-0 transition-all duration-500 group-hover:max-h-20 group-hover:opacity-100 max-[900px]:max-h-[100px] max-[900px]:opacity-100">
          {project.description}
        </div>
        <span className="mt-5 inline-flex -translate-x-2.5 items-center gap-2 text-[10px] uppercase tracking-[2px] text-gold opacity-0 transition-all duration-400 delay-100 group-hover:translate-x-0 group-hover:opacity-100 max-[900px]:translate-x-0 max-[900px]:opacity-100">
          {project.cta}
        </span>
      </div>
    </Link>
  );
}

export function Work() {
  return (
    <section id="work" className="bg-cream py-[120px] max-[900px]:py-20 max-[600px]:py-16 max-[600px]:px-5">
      <div className="mx-auto max-w-[1200px] px-12 max-[900px]:px-6">
        <Reveal direction="left" className="mb-16 flex items-center gap-4 text-[10px] uppercase tracking-[4px] text-gold-label">
          Chapter 02 — Work
          <span className="h-px flex-1 bg-gold-light" />
        </Reveal>

        <div className="mb-12 flex items-end justify-between max-[900px]:flex-col max-[900px]:items-start max-[900px]:gap-3">
          <Reveal
            as="h2"
            className="font-serif text-[length:var(--font-size-section)] font-bold leading-none tracking-[var(--tracking-section)]"
          >
            Problems solved.
            <br />
            <em className="font-normal italic text-gold-muted">Stories shipped.</em>
          </Reveal>
          <Reveal delay={0.2}>
            <span className="text-[11px] uppercase tracking-[2px] text-text-count">
              02 case studies
            </span>
          </Reveal>
        </div>

        <Reveal direction="scale" delay={0.1}>
          <div className="grid grid-cols-2 gap-[3px] max-[900px]:grid-cols-1">
            {projects.map((project) => (
              <ProjectCard key={project.num} project={project} />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

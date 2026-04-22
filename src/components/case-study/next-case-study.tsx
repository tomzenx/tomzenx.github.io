import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/ui/reveal";
import { projects, type Project } from "@/lib/data";

export function NextCaseStudy({ currentSlug }: { currentSlug: string }) {
  const currentIndex = projects.findIndex((p) => p.slug === currentSlug);
  if (currentIndex === -1) return null;
  const next: Project =
    projects[(currentIndex + 1) % projects.length];

  return (
    <section className="bg-dark-hero py-[100px] text-cream max-[900px]:py-16 max-[600px]:py-12 max-[600px]:px-5">
      <div className="mx-auto max-w-[1200px] px-12 max-[900px]:px-6">
        <Reveal className="mb-8 text-[10px] uppercase tracking-[4px] text-gold-label">
          Next Case Study
        </Reveal>
        <Link
          href={next.href}
          className="group relative block aspect-[16/7] overflow-hidden bg-dark no-underline max-[900px]:aspect-[16/10]"
        >
          <Image
            src={next.image}
            alt={next.alt}
            fill
            sizes="(max-width: 900px) 100vw, 1200px"
            className="object-cover transition-all duration-800 ease-[cubic-bezier(0.16,1,0.3,1)] scale-[1.04] brightness-[0.4] saturate-[0.65] group-hover:scale-100 group-hover:brightness-[0.28]"
          />
          <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/85 via-black/25 to-transparent p-12 max-[600px]:p-6">
            <div className="mb-3 text-[10px] uppercase tracking-[3px] text-gold">
              {next.num} &mdash; {next.category}
            </div>
            <div className="mb-4 font-serif text-[length:var(--font-size-about-hed)] font-bold leading-[1.1] tracking-[var(--tracking-card)] text-cream max-[600px]:text-[28px]">
              {next.title}
            </div>
            <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[2px] text-gold">
              Continue reading &rarr;
            </span>
          </div>
        </Link>
        <div className="mt-8 flex justify-end">
          <Link
            href="/#work"
            className="text-[11px] uppercase tracking-[2px] text-text-cream-muted no-underline transition-colors duration-300 hover:text-gold"
          >
            View all work &rarr;
          </Link>
        </div>
      </div>
    </section>
  );
}

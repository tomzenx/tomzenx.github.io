import { Nav } from "@/components/layout/nav";
import { Footer } from "@/components/layout/footer";
import { Reveal } from "@/components/ui/reveal";
import type { ReactNode } from "react";

interface CaseStudyLayoutProps {
  title: string;
  meta: { client: string; role: string; duration: string };
  children: ReactNode;
}

export function CaseStudyLayout({ title, meta, children }: CaseStudyLayoutProps) {
  return (
    <>
      <Nav />
      <main id="main-content">
        {/* Hero */}
        <section className="bg-dark-hero py-[120px] text-cream max-[900px]:py-20 max-[600px]:py-16 max-[600px]:px-5">
          <div className="mx-auto max-w-[1200px] px-12 max-[900px]:px-6">
            <Reveal>
              <a
                href="/#work"
                className="mb-12 inline-block text-[11px] font-semibold uppercase tracking-[2px] text-gold no-underline hover:text-gold-hover hover:underline"
              >
                &larr; Back to Work
              </a>
            </Reveal>
            <div className="text-center">
              <Reveal
                as="h1"
                delay={0.1}
                className="mb-6 font-serif text-[length:var(--font-size-section)] font-bold leading-none tracking-[var(--tracking-section)]"
              >
                {title}
              </Reveal>
              <Reveal delay={0.2} className="flex flex-wrap justify-center gap-8 text-[11px] uppercase tracking-[2px] text-gold-label max-[900px]:gap-4">
                <span>Client: {meta.client}</span>
                <span>Role: {meta.role}</span>
                <span>Duration: {meta.duration}</span>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Content */}
        <section className="bg-cream py-[120px] max-[900px]:py-20 max-[600px]:py-16 max-[600px]:px-5">
          <div className="mx-auto max-w-[1200px] px-12 max-[900px]:px-6">
            <article className="case-study-content mx-auto max-w-[760px] [&_h2]:mt-16 [&_h2]:mb-8 [&_h2]:font-serif [&_h2]:text-[length:var(--font-size-cs-h2)] [&_h2]:font-bold [&_h2]:leading-[1.05] [&_h2]:tracking-[var(--tracking-clients)] [&_h3]:mt-12 [&_h3]:mb-6 [&_h3]:font-serif [&_h3]:text-[length:var(--font-size-cs-h3)] [&_h3]:font-bold [&_h3]:leading-[1.1] [&_h3]:tracking-[var(--tracking-card)] [&_p]:mb-5 [&_p]:text-[15px] [&_p]:leading-[1.85] [&_p]:text-text-body [&_img]:my-12 [&_img]:max-w-full [&_img]:rounded-lg">
              {children}
            </article>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

import { Reveal } from "@/components/ui/reveal";

export function Footer() {
  return (
    <footer id="contact" className="bg-dark-footer py-[100px] pb-[60px] max-[900px]:py-20 max-[900px]:pb-12 max-[600px]:px-5 max-[600px]:py-16 max-[600px]:pb-10">
      <div className="mx-auto flex max-w-[1200px] flex-col items-center px-12 text-center max-[900px]:px-6">
        <Reveal as="h2" className="mb-5 font-serif text-[length:var(--font-size-footer-hed)] font-bold leading-none tracking-[var(--tracking-footer)] text-cream">
          Let&apos;s take an
          <br />
          <em className="font-normal italic text-gold">adventure</em> together.
        </Reveal>
        <Reveal as="p" delay={0.1} className="mb-10 text-sm text-text-muted">
          Open to collaborations, full-time roles, and the occasional wild idea.
        </Reveal>
        <Reveal delay={0.2}>
          <a
            href="mailto:tomzenx@gmail.com"
            className="relative inline-flex items-center gap-2.5 overflow-hidden bg-gold px-12 py-5 text-[13px] font-semibold uppercase tracking-[3px] text-dark no-underline transition-transform duration-200 hover:-translate-y-0.5"
          >
            Say Hello →
            <span className="absolute inset-0 -translate-x-full bg-[rgba(255,255,255,0.12)] transition-transform duration-300 hover:translate-x-0" />
          </a>
        </Reveal>
        <p className="mt-16 text-[10px] uppercase tracking-[3px] text-text-footer">
          &copy; 2026 Tommy Truong
        </p>
      </div>
    </footer>
  );
}

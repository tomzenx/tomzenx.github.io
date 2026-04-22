import Link from "next/link";
import { Nav } from "@/components/layout/nav";
import { Footer } from "@/components/layout/footer";

export default function NotFound() {
  return (
    <>
      <Nav />
      <main
        id="main-content"
        className="flex min-h-screen flex-col items-center justify-center bg-dark-hero px-6 text-center text-cream"
      >
        <p className="mb-4 text-[10px] uppercase tracking-[4px] text-gold">
          Error 404
        </p>
        <h1 className="mb-6 max-w-[720px] font-serif text-[length:var(--font-size-section)] font-bold leading-none tracking-[var(--tracking-section)]">
          This page{" "}
          <em className="font-normal italic text-gold">wandered off.</em>
        </h1>
        <p className="mb-10 max-w-[480px] text-[15px] leading-[1.85] text-text-lighter">
          The URL you followed either moved, was renamed, or never existed.
          Let&rsquo;s get you back to the work.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 bg-gold px-8 py-4 text-[11px] font-semibold uppercase tracking-[2px] text-dark no-underline transition-transform duration-200 hover:-translate-y-0.5"
        >
          Back to home &rarr;
        </Link>
      </main>
      <Footer />
    </>
  );
}

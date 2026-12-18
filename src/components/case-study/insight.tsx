import { Reveal } from "@/components/ui/reveal";

/**
 * One sentence of judgement set as a chapter break (DD § 3.18).
 * A paragraph, not a heading or blockquote. Copy must be lifted from the
 * case study itself; never write filler.
 */
export function Insight({ children }: { children: string }) {
  return (
    <Reveal
      as="p"
      className="mx-auto max-w-quiet-headline px-quiet-gutter py-quiet-section text-quiet-h3 text-balance text-quiet-ink"
    >
      {children}
    </Reveal>
  );
}

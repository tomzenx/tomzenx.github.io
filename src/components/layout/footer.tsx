import { Mail } from "lucide-react";
import { FooterFade } from "@/components/layout/footer-fade";
import { TextLink } from "@/components/ui/text-link";
import { contact } from "@/lib/data";

const button =
  "inline-flex min-h-11 items-center justify-center rounded-[16px] px-6 text-quiet-body-sm font-medium transition-colors duration-150";

/**
 * Site footer, after the reference portfolio: a soft white-to-gray panel inset
 * from the page edge with 48px bottom corners, a small uppercase eyebrow, a
 * very large headline, Resume (dark) and LinkedIn (outline) buttons, and a
 * small email with a mail icon. No copyright line. Server component; the
 * fade-in is the only client leaf.
 */
export function Footer() {
  return (
    <footer id="contact" className="scroll-mt-quiet-nav bg-quiet-canvas px-2.5 pb-2.5">
      <FooterFade className="rounded-b-[48px] bg-gradient-to-b from-quiet-canvas to-quiet-canvas-alt px-quiet-gutter py-quiet-section text-center">
        <p className="text-[0.75rem] font-medium uppercase tracking-[0.12em] text-quiet-ink-secondary">
          Open to senior product design roles
        </p>
        <h2 className="mt-4 text-quiet-display font-bold text-balance text-quiet-ink">
          Let&rsquo;s talk.
        </h2>
        <ul role="list" className="mt-10 flex flex-wrap justify-center gap-3">
          <li>
            <a
              href={contact.resume}
              target="_blank"
              rel="noopener noreferrer"
              className={`${button} bg-quiet-ink text-quiet-ink-inverse hover:bg-quiet-ink-secondary`}
            >
              Resume<span className="sr-only"> (opens in new tab)</span>
            </a>
          </li>
          <li>
            <a
              href={contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className={`${button} border border-quiet-ink bg-quiet-canvas text-quiet-ink hover:bg-quiet-canvas-alt`}
            >
              LinkedIn<span className="sr-only"> (opens in new tab)</span>
            </a>
          </li>
        </ul>
        <p className="mt-10">
          <TextLink
            variant="quiet"
            href={`mailto:${contact.email}`}
            className="inline-flex min-h-11 items-center gap-1.5 text-quiet-body-sm"
          >
            <Mail aria-hidden="true" className="size-3.5" />
            {contact.email}
          </TextLink>
        </p>
      </FooterFade>
    </footer>
  );
}

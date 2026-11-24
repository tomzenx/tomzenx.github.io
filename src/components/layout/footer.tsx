import { TextLink } from "@/components/ui/text-link";
import { contact } from "@/lib/data";

// Inline links ignore min-height, so the 44px target (DD § 1.6 touch rule)
// needs a flex box. No chevron here, so blockified children can't take the underline.
const target = "inline-flex min-h-11 items-center";

const links = [
  { label: "Resume", href: contact.resume },
  { label: "LinkedIn", href: contact.linkedin },
] as const;

/** Site footer (DD § 3.3). Server component; no reveal, no button. */
export function Footer() {
  return (
    <footer
      id="contact"
      className="scroll-mt-quiet-nav border-t border-quiet-hairline bg-quiet-canvas px-quiet-gutter pt-quiet-section pb-10 text-center"
    >
      <h2 className="text-quiet-h2 text-balance text-quiet-ink">Get in touch.</h2>
      <p className="mt-3 text-quiet-body text-quiet-ink-secondary">
        Open to senior product design roles.
      </p>
      <p className="mt-2">
        <TextLink
          variant="standalone"
          href={`mailto:${contact.email}`}
          className={`${target} text-quiet-body-lg`}
        >
          {contact.email}
        </TextLink>
      </p>
      <ul role="list" className="mt-4 flex justify-center gap-8">
        {links.map(({ label, href }) => (
          <li key={label}>
            <TextLink
              variant="quiet"
              href={href}
              external
              className={`${target} text-quiet-body-sm`}
            >
              {label}
            </TextLink>
          </li>
        ))}
      </ul>
      <p className="mt-20 text-quiet-caption text-quiet-ink-secondary">
        © 2026 Tommy Truong
      </p>
    </footer>
  );
}

import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Every text link on the site (DD § 3.5).
 * Color changes over 150ms; the underline appears instantly.
 * Visited looks the same as unvisited (approved 2026-11-22).
 */

export type TextLinkVariant = "inline" | "standalone" | "quiet" | "nav";

const variantClasses: Record<TextLinkVariant, string> = {
  // Inside Prose. Always underlined: link vs ink is only 3.02:1.
  inline: "text-quiet-link underline hover:text-quiet-link-hover",
  // Tile CTA, footer email, "View all work", 404.
  standalone: "text-quiet-link hover:text-quiet-link-hover hover:underline",
  // Footer Resume/LinkedIn only. Never in running text.
  quiet: "text-quiet-ink-secondary hover:text-quiet-ink hover:underline",
  // Nav, breadcrumb. The current page stays underlined.
  nav: "text-quiet-ink hover:underline aria-[current=page]:underline",
};

interface TextLinkProps {
  href: string;
  variant?: TextLinkVariant;
  /** Appends an `aria-hidden` "›". Standalone links only. */
  chevron?: boolean;
  /** Opens in a new tab. Defaults to true for off-site http(s) URLs and PDFs. */
  external?: boolean;
  className?: string;
  /** Marks the current page (nav). The `nav` variant keeps it underlined. */
  "aria-current"?: "page";
  children: ReactNode;
}

const isOffsite = (href: string) => /^https?:\/\//i.test(href);
const isPdf = (href: string) => /\.pdf($|[?#])/i.test(href);
const isMailOrTel = (href: string) => /^(mailto|tel):/i.test(href);

export function TextLink({
  href,
  variant = "inline",
  chevron = false,
  external,
  className,
  "aria-current": ariaCurrent,
  children,
}: TextLinkProps) {
  const opensNewTab = external ?? (isOffsite(href) || isPdf(href));
  const usesAnchor = opensNewTab || isOffsite(href) || isPdf(href) || isMailOrTel(href);

  const classes = cn(
    "decoration-1 underline-offset-4 transition-colors duration-150",
    variantClasses[variant],
    // One box for the focus ring: an inline <a> with an inline-block chevron
    // outlines as two fragments. Not inline-flex: blockified flex children would
    // take the underline, and it would run under the ›.
    chevron && "inline-block",
    className,
  );

  const content = (
    <>
      {children}
      {chevron && (
        // inline-block keeps the underline off the chevron (Apple behavior).
        <span aria-hidden="true" className="inline-block ps-1">
          ›
        </span>
      )}
      {opensNewTab && <span className="sr-only"> (opens in new tab)</span>}
    </>
  );

  if (usesAnchor) {
    return (
      <a
        href={href}
        className={classes}
        aria-current={ariaCurrent}
        {...(opensNewTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} aria-current={ariaCurrent}>
      {content}
    </Link>
  );
}

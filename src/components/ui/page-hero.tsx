import type { ReactNode } from "react";
import { Figure } from "@/components/ui/figure";
import { MetaBlock, type MetaItem } from "@/components/ui/meta-block";
import { TextLink } from "@/components/ui/text-link";

/**
 * First block of every non-home page: case studies, /about, 404 (DD § 3.10).
 * A page header inside <main>, not the banner landmark. Never revealed.
 * Bottom padding is 0: the next block supplies its own top spacing.
 */

export type Crumb = { label: string; href: string };

interface PageHeroProps {
  /** Ancestors only; the current page (`title`) is appended. Omit → no breadcrumb. */
  breadcrumb?: Crumb[];
  eyebrow?: string;
  /** The page's <h1>. */
  title: string;
  lede?: ReactNode;
  meta?: MetaItem[];
  image?: { src: string; alt: string; caption?: string; /** Canvas-alt plate for screenshots with white edges. */ plate?: boolean };
  /** Rendered after the lede (e.g. the 404 "Back to home" link). */
  children?: ReactNode;
}

export function PageHero({ breadcrumb, eyebrow, title, lede, meta, image, children }: PageHeroProps) {
  return (
    <header className="px-quiet-gutter pt-quiet-page-top">
      {breadcrumb && breadcrumb.length > 0 && (
        <nav aria-label="Breadcrumb" className="mx-auto mb-12 max-w-quiet-wide">
          <ol role="list" className="flex flex-wrap items-center gap-x-2 gap-y-1 text-quiet-body-sm">
            {breadcrumb.map((crumb) => (
              <li key={crumb.href} className="flex items-center gap-x-2">
                <TextLink href={crumb.href} variant="standalone">
                  {crumb.label}
                </TextLink>
                <span aria-hidden="true" className="text-quiet-ink-secondary">
                  /
                </span>
              </li>
            ))}
            <li aria-current="page" className="text-quiet-ink-secondary">
              {title}
            </li>
          </ol>
        </nav>
      )}

      <div className="mx-auto max-w-quiet-headline text-center">
        {eyebrow && (
          <p className="text-quiet-body font-semibold text-quiet-ink-secondary">{eyebrow}</p>
        )}
        <h1 className="mt-2 text-quiet-h1 text-balance text-quiet-ink first:mt-0">{title}</h1>
        {lede && <p className="mt-4 text-quiet-lede text-quiet-ink-secondary">{lede}</p>}
        {children && <div className="mt-8">{children}</div>}
      </div>

      {meta && meta.length > 0 && (
        <MetaBlock items={meta} layout="row" className="mx-auto mt-12 max-w-quiet-content" />
      )}

      {image && (
        <Figure
          src={image.src}
          alt={image.alt}
          caption={image.caption}
          plate={image.plate}
          width="wide"
          priority
          className="mt-16 mb-0"
        />
      )}
    </header>
  );
}

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useRef, useState } from "react";
import { MenuToggle, MobileMenu, type MenuItem } from "@/components/layout/mobile-menu";
import { TextLink } from "@/components/ui/text-link";
import { contact } from "@/lib/data";

/**
 * Nav (DD § 3.1): fixed, frosted, identical at rest and scrolled.
 *
 * HARD RULE: <header> and <nav> never get backdrop-filter, filter, transform,
 * perspective, will-change or contain. Any of them makes a containing block
 * that traps the fixed MobileMenu overlay (the 40px collapse). The blur lives
 * on the aria-hidden child layer via `quiet-chrome`.
 */

const items: MenuItem[] = [
  { label: "Work", href: "/#work" },
  { label: "About", href: "/#about" },
  { label: "Resume", href: contact.resume }, // TextLink: PDF → new tab + sr-only note
  // Ink on the bar (blue is 3.47:1 on worst-case chrome); blue in the opaque overlay.
  { label: "Contact", href: `mailto:${contact.email}`, overlayVariant: "standalone" },
];

export function Nav() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  const closeMenu = useCallback((returnFocus: boolean) => {
    setMenuOpen(false);
    if (returnFocus) toggleRef.current?.focus();
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 h-quiet-nav">
      <div aria-hidden="true" className="quiet-chrome absolute inset-0 -z-10" />
      <nav
        aria-label="Primary"
        className="mx-auto box-content flex h-full max-w-quiet-wide items-center justify-between px-quiet-gutter"
      >
        <Link href="/" className="text-quiet-body font-semibold text-quiet-ink">
          Tommy Truong
        </Link>

        <ul role="list" className="hidden gap-8 quiet-md:flex">
          {items.map((item) => (
            <li key={item.label}>
              <TextLink
                href={item.href}
                variant="nav"
                aria-current={item.href === pathname ? "page" : undefined}
                className="text-quiet-body-sm"
              >
                {item.label}
              </TextLink>
            </li>
          ))}
        </ul>

        <MenuToggle ref={toggleRef} open={menuOpen} onToggle={() => setMenuOpen((o) => !o)} />
      </nav>

      <MobileMenu
        open={menuOpen}
        items={items}
        currentPath={pathname}
        toggleRef={toggleRef}
        onClose={closeMenu}
      />
    </header>
  );
}

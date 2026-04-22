"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import {
  motion,
  useScroll,
  useMotionValueEvent,
  useReducedMotion,
} from "framer-motion";
import Link from "next/link";

type NavLink = {
  label: string;
  href: string;
  external?: boolean;
  isCta?: boolean;
};

const navLinks: NavLink[] = [
  { label: "Work", href: "/#work" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
  { label: "Resume", href: "/assets/tommy-resume.pdf", external: true },
  { label: "Say Hello", href: "mailto:tomzenx@gmail.com", isCta: true },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollY } = useScroll();
  const reducedMotion = useReducedMotion();
  const menuRef = useRef<HTMLDivElement>(null);
  const hamburgerRef = useRef<HTMLButtonElement>(null);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 60);
  });

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  // Close on Escape; trap focus inside the open overlay
  useEffect(() => {
    if (!menuOpen) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        hamburgerRef.current?.focus();
        return;
      }
      if (e.key !== "Tab") return;

      const focusable = menuRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled])'
      );
      if (!focusable || focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKey);
    // Move focus into the menu on open
    const firstLink = menuRef.current?.querySelector<HTMLElement>("a[href]");
    firstLink?.focus();

    return () => document.removeEventListener("keydown", handleKey);
  }, [menuOpen]);

  const closeMenu = useCallback(() => {
    setMenuOpen(false);
  }, []);

  const entrance = (delay: number) =>
    reducedMotion
      ? undefined
      : {
          initial: { opacity: 0, y: -12 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.8, delay },
        };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-400 ${
        scrolled
          ? "bg-[rgba(26,26,26,0.96)] backdrop-blur-[16px] py-3.5"
          : "py-[22px]"
      } ${menuOpen ? "bg-[rgba(26,26,26,0.96)]" : ""}`}
      aria-label="Primary navigation"
    >
      <div className="mx-auto flex max-w-[1200px] items-center justify-between px-12 max-[900px]:px-5">
        <motion.a
          href="/"
          className="font-serif text-lg font-bold tracking-[-0.5px] text-cream no-underline"
          {...(entrance(0.2) ?? {})}
        >
          Tommy Truong
        </motion.a>

        {/* Desktop nav links */}
        <ul className="flex list-none gap-9 max-[900px]:hidden" role="list">
          {navLinks.map((link, i) => {
            const linkClass = `text-[11px] uppercase tracking-[2px] no-underline transition-colors duration-300 ${
              link.isCta
                ? "bg-gold px-[18px] py-2 text-dark tracking-[1.5px] hover:bg-gold-hover"
                : "text-text-cream-muted hover:text-gold"
            }`;
            return (
              <motion.li key={link.label} {...(entrance(0.3 + i * 0.1) ?? {})}>
                {link.external ? (
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    {link.label}
                  </a>
                ) : link.href.startsWith("mailto:") ? (
                  <a href={link.href} className={linkClass}>
                    {link.label}
                  </a>
                ) : (
                  <Link href={link.href} className={linkClass}>
                    {link.label}
                  </Link>
                )}
              </motion.li>
            );
          })}
        </ul>

        {/* Hamburger */}
        <button
          ref={hamburgerRef}
          className="hidden flex-col gap-[5px] border-none bg-transparent p-1 max-[900px]:flex"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
        >
          <span
            className={`block h-[1.5px] w-[22px] bg-cream transition-all duration-300 ${
              menuOpen ? "translate-x-0 translate-y-[6.5px] rotate-45" : ""
            }`}
          />
          <span
            className={`block h-[1.5px] w-[22px] bg-cream transition-all duration-300 ${
              menuOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block h-[1.5px] w-[22px] bg-cream transition-all duration-300 ${
              menuOpen ? "-translate-y-[6.5px] -rotate-45" : ""
            }`}
          />
        </button>
      </div>

      {/* Mobile overlay */}
      {menuOpen && (
        <div
          ref={menuRef}
          id="mobile-nav"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
          className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-10 bg-[rgba(17,17,17,0.98)]"
        >
          {navLinks.map((link) => {
            const linkClass = `text-base uppercase tracking-[3px] no-underline ${
              link.isCta
                ? "bg-gold px-[18px] py-2 text-dark"
                : "text-text-cream-muted hover:text-gold"
            }`;
            if (link.external) {
              return (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={closeMenu}
                  className={linkClass}
                >
                  {link.label}
                </a>
              );
            }
            if (link.href.startsWith("mailto:")) {
              return (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={closeMenu}
                  className={linkClass}
                >
                  {link.label}
                </a>
              );
            }
            return (
              <Link
                key={link.label}
                href={link.href}
                onClick={closeMenu}
                className={linkClass}
              >
                {link.label}
              </Link>
            );
          })}
        </div>
      )}
    </nav>
  );
}

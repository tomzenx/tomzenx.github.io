"use client";

import { useState, useEffect } from "react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import Link from "next/link";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 60);
  });

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  const navLinks = [
    { label: "Work", href: "/#work" },
    { label: "About", href: "/#about" },
    { label: "Resume", href: "/assets/tommy-resume.pdf", external: true },
    { label: "Say Hello", href: "mailto:tomzenx@gmail.com", isCta: true },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-100 transition-all duration-400 ${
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
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Tommy Truong
        </motion.a>

        {/* Desktop nav links */}
        <ul className="flex list-none gap-9 max-[900px]:hidden" role="list">
          {navLinks.map((link, i) => (
            <motion.li
              key={link.label}
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 + i * 0.1 }}
            >
              {link.external ? (
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener"
                  className={`text-[11px] uppercase tracking-[2px] no-underline transition-colors duration-300 ${
                    link.isCta
                      ? "bg-gold px-[18px] py-2 text-dark tracking-[1.5px] hover:bg-gold-hover"
                      : "text-text-cream-muted hover:text-gold"
                  }`}
                >
                  {link.label}
                </a>
              ) : (
                <a
                  href={link.href}
                  className={`text-[11px] uppercase tracking-[2px] no-underline transition-colors duration-300 ${
                    link.isCta
                      ? "bg-gold px-[18px] py-2 text-dark tracking-[1.5px] hover:bg-gold-hover"
                      : "text-text-cream-muted hover:text-gold"
                  }`}
                >
                  {link.label}
                </a>
              )}
            </motion.li>
          ))}
        </ul>

        {/* Hamburger */}
        <button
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
          id="mobile-nav"
          className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-10 bg-[rgba(17,17,17,0.98)]"
        >
          {navLinks.map((link) =>
            link.external ? (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener"
                onClick={closeMenu}
                className={`text-base uppercase tracking-[3px] no-underline ${
                  link.isCta
                    ? "bg-gold px-[18px] py-2 text-dark"
                    : "text-text-cream-muted hover:text-gold"
                }`}
              >
                {link.label}
              </a>
            ) : (
              <a
                key={link.label}
                href={link.href}
                onClick={closeMenu}
                className={`text-base uppercase tracking-[3px] no-underline ${
                  link.isCta
                    ? "bg-gold px-[18px] py-2 text-dark"
                    : "text-text-cream-muted hover:text-gold"
                }`}
              >
                {link.label}
              </a>
            )
          )}
        </div>
      )}
    </nav>
  );
}

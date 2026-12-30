/**
 * Quiet motion values (DD § 1.8). The only place Framer Motion gets numbers
 * from. Mirrors the `--quiet-duration-*` / `--ease-quiet-*` tokens in globals.css.
 *
 * Iteration 2 (DD § 1.8.1): `easeScrub` and `scroll` mirror the CSS
 * scroll-driven moment tokens for tests and docs only. Product moments are
 * CSS-only: never import `scroll` at runtime to drive a moment.
 */
export const MOTION = {
  fast: 0.15, base: 0.32, slow: 0.6,
  easeOut: [0.16, 1, 0.3, 1] as const,
  easeStandard: [0.4, 0, 0.6, 1] as const,
  easeScrub: [0.5, 1, 0.89, 1] as const,            // mirrors --ease-quiet-scrub
  // Scroll reveal (slowed and softened 2026-12-29): longer, gentler rise, ease-out
  // without the expo snap at the start.
  reveal: { duration: 1.0, y: 24, ease: [0.22, 0.61, 0.36, 1] as const },
  revealY: 24, stagger: 0.12, maxStagger: 0.36,
  // Reveal fires once any part of the block is 15% above the viewport's
  // bottom edge. A margin, not a fraction (was `amount: 0.15`, 2026-11-24
  // a11y 1.4.10): a fraction can never be met by a block taller than
  // viewport ÷ 0.15, so a long list at 320×256 stayed invisible.
  revealAmount: "some", revealMargin: "0px 0px -15% 0px",
  scroll: {                                          // mirrors globals.css; read by tests/docs only
    insetRange: "entry 10% cover 55%", insetX: 0.07, insetY: 0.04,
    hookScrub: "50svh", pinScrub: "50svh", dotFrom: 0.6, // ruled 2026-11-24 (was 80 / 60), DD § 1.8.1 rule 4
    hookMinHeight: "35em",                           // 560px at 16px; em so it scales with the user font size
    pinMinWidth: 1069, pinMinHeight: 700,            // px at 16px; the CSS gate is 66.8125em × 43.75em
  },
} as const;

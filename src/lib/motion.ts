/**
 * Quiet motion values (DD § 1.8). The only place Framer Motion gets numbers
 * from. Mirrors the `--quiet-duration-*` / `--ease-quiet-*` tokens in globals.css.
 */
export const MOTION = {
  fast: 0.15, base: 0.32, slow: 0.6,
  easeOut: [0.16, 1, 0.3, 1] as const,
  easeStandard: [0.4, 0, 0.6, 1] as const,
  revealY: 16, revealAmount: 0.15, stagger: 0.08, maxStagger: 0.16,
} as const;

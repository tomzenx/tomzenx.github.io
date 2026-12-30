/**
 * 2px card border colors, shared by the Case Studies and testimonial cards.
 * A fixed "shuffle" (no Math.random, so server and client render the same):
 * all four palette colors, and no two neighbors match in a 3-column grid or
 * a single stacked column.
 */
export const cardBorders = [
  "border-quiet-g-blue",
  "border-quiet-g-green",
  "border-quiet-g-red",
  "border-quiet-g-yellow",
  "border-quiet-g-blue",
  "border-quiet-g-green",
] as const;

import { clsx, type ClassValue } from "clsx"
import { extendTailwindMerge } from "tailwind-merge"

// Teach tailwind-merge the Quiet theme scales (names mirror globals.css @theme).
// Without this, `text-quiet-h1` and `text-quiet-ink` both read as text *colors*
// (the later one deletes the size), and `pt-quiet-page-top pt-0`,
// `max-w-quiet-prose max-w-quiet-content`, etc. keep both classes, so CSS source
// order wins instead of argument order. Colors need no entry: unknown
// `text-/bg-quiet-*` already fall through to the color groups.
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: [
        "quiet-display",
        "quiet-h1",
        "quiet-h2",
        "quiet-h3",
        "quiet-h4",
        "quiet-lede",
        "quiet-body-lg",
        "quiet-body",
        "quiet-body-sm",
        "quiet-caption",
        "quiet-numeral",
      ],
      spacing: ["quiet-nav", "quiet-gutter", "quiet-section", "quiet-page-top"],
      container: ["quiet-wide", "quiet-content", "quiet-headline", "quiet-prose"],
      radius: ["quiet-md", "quiet-lg", "quiet-full"],
      ease: ["quiet-out", "quiet-standard", "quiet-scrub"],
    },
  },
})

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

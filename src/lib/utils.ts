import { clsx, type ClassValue } from "clsx"
import { extendTailwindMerge } from "tailwind-merge"

// Teach tailwind-merge the Quiet type scale. Without this, `text-quiet-h1` and
// `text-quiet-ink` both read as text *colors*, and the later one deletes the size.
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      "font-size": [
        {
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
          ],
        },
      ],
    },
  },
})

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

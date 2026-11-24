# Portfolio "Quiet" components — motion

Restrained: motion confirms that something happened; it never performs. This file owns **Reveal** (the one shared motion primitive), the reveal / never-reveal table, hover behavior, reduced motion, and the duration/easing tokens. Mobile-menu and BeforeAfter motion details stay with their components (`chrome.md`, `case-study.md`) and follow these tokens.

## Tokens

**Durations** — CSS vars in `:root`, mirrored in `src/lib/motion.ts`. Tailwind v4 has no duration namespace, so use the numeric utilities `duration-150` / `duration-320` / `duration-600`.

| Token | Value | Use |
|---|---|---|
| `--quiet-duration-fast` | 150ms | Link color change (underline is instant) |
| `--quiet-duration-base` | 320ms | Mobile-menu fade, menu-button bar morph |
| `--quiet-duration-slow` | 600ms | Scroll reveal, tile image hover scale |

**Easing:**

| Token | Curve | Use |
|---|---|---|
| `--ease-quiet-out` → `ease-quiet-out` | `cubic-bezier(0.16, 1, 0.3, 1)` | Reveals, tile image scale |
| `--ease-quiet-standard` → `ease-quiet-standard` | `cubic-bezier(0.4, 0, 0.6, 1)` | Chrome: menu, menu button |

*(Amendments § 5 #19–#20: base is 320ms not 300; standard easing is Apple's `(0.4,0,0.6,1)`, not `(0.25,0.1,0.25,1)`; out easing is the sketch's `(0.16,1,0.3,1)`, not `(0.22,1,0.36,1)`; the template's `quiet-duration-reveal` is named `slow`.)*

`src/lib/motion.ts` is the **only** place Framer gets numbers:

```ts
export const MOTION = {
  fast: 0.15, base: 0.32, slow: 0.6,
  easeOut: [0.16, 1, 0.3, 1] as const,
  easeStandard: [0.4, 0, 0.6, 1] as const,
  revealY: 16, revealAmount: 0.15, stagger: 0.08, maxStagger: 0.16,
} as const;
```

No springs, no bounce (legacy `stiffness 200 / damping 20` retires).

## Reveal

- **The one reveal:** `opacity 0 → 1` + `y 16px → 0`, 600ms, `ease-quiet-out`, **once**, at `amount: 0.15`. No blur, scale, or x-offset. Stagger 80ms, ≤3 siblings (delay capped at 0.16s).
- **Props:** `as?: "div" | "section" | "article" | "figure" | "ul" | "li" | "p" | "h2" | "h3"` (`h1` only until legacy callers are gone), `delay?` (clamped to `maxStagger`), `className?`, `children`. Deprecated no-ops kept until phase end so legacy and `/presentation-design` compile: `direction`, `duration`.
- **Implementation contract:**
  ```tsx
  const reduce = useReducedMotion();               // null on server; only affects `transition`
  const Component = motionComponents[as];
  return (
    <Component
      data-reveal
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: MOTION.revealAmount }}
      variants={{ hidden: { opacity: 0, y: MOTION.revealY }, visible: { opacity: 1, y: 0 } }}
      transition={reduce ? { duration: 0 } : { duration: MOTION.slow, delay: Math.min(delay, MOTION.maxStagger), ease: MOTION.easeOut }}
      className={className}
    >{children}</Component>
  );
  ```
- **Hard rule: Reveal always renders the same element.** Reduced motion changes **only** `transition` (to `{ duration: 0 }`). Never `if (reduce) return <div>…</div>` — that tree branch is the hydration bug that leaves content stuck at `opacity: 0`.
- **`<noscript>` override is required** in `layout.tsx`: `<noscript><style>{"[data-reveal]{opacity:1!important;transform:none!important}"}</style></noscript>`.
- **Containing-block rule:** a revealed element has a `transform` while animating, so it becomes the containing block for `absolute` descendants. A stretched link must live **inside** the revealed element, never cross it. Reveal the whole card, never a sub-part between the card and its stretched link.
- **QA:** scroll in chunks before a `fullPage` screenshot, or below-fold content captures at opacity 0.

| Reveals (one block at a time) | Never reveals |
|---|---|
| CaseStudyTile as a whole `<article>` (tile 2; Flux tabled) | **Intro** (first viewport, LCP) |
| Testimonial figures (stagger ≤3) | **Tile 1** (above the fold, LCP image) |
| SectionHeading + its intro, as one block | **PageHero** (breadcrumb, h1, lede, MetaBlock, hero image) |
| Figure, BeforeAfter, Exhibit (not built — Flux tabled), StatList, PointList, DetailList, Insight | **Prose paragraphs** |
| | Nav, MobileMenu links, Footer, CaseStudyPager |
| | Any single word or letter; any looping or ambient animation |

## Hover

| Element | Hover | Timing |
|---|---|---|
| Standalone / nav / quiet links | Underline appears; color → link-hover (standalone) or ink (quiet) | Color 150ms, underline instant |
| Prose inline links | Already underlined; color → link-hover | 150ms |
| CaseStudyTile (anywhere) | CTA underlines; image scales to **1.02**, `motion-safe:` only | 600ms `ease-quiet-out` |
| Pager links | Title underlines | Instant |
| Everything else | **Nothing.** No lift, shadow, brightness, or scale. | — |

## Reduced motion

Every duration goes to 0 and **the rendered tree never changes**. Tile scale is `motion-safe:` only. The global reduced-motion sweep in `globals.css` stays. No component branches its rendered tree on `useReducedMotion()`.

## When NOT to use motion

- **No parallax** — anywhere, any amount. *(Amendment § 5 #24 overrules the brand guide's "≤8% on full-bleed images".)* `parallax-image.tsx` is retired.
- **No word-by-word or letter-by-letter reveal.** No blur-in. No `x` offsets or scale-in.
- **No custom cursor**, no grain, no floating orbs, no tickers, no scroll-hijacking, no looping/ambient animation.
- **No springs or bounce.** Tweens with the two easings only.
- **Don't reveal above-the-fold content** or prose paragraphs.
- **Don't nest reveals** (one reveal per block) or reveal a sub-part of a tile.
- **Don't scatter literal durations/easings** in components. Use `MOTION` / the tokens.
- **Don't add a nav entrance, scroll-linked nav state, or footer reveal.**
- **Don't put `transform`/`will-change` on `<header>`/`<nav>`** — it traps the fixed overlay (same family as the `backdrop-filter` bug).

## Quick reference — common slots

- New below-fold block → wrap once in `<Reveal as="…">`
- Three cards in a row → `delay={i * 0.08}` (max 3)
- Hover on a non-link → none
- Menu open/close → 320ms `ease-quiet-standard` fade
- Tile image hover → `motion-safe:group-hover:scale-102 transition-transform duration-600 ease-quiet-out`

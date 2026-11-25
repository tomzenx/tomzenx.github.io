# Portfolio "Quiet" components — motion

Restrained: motion confirms that something happened; it never performs. This file owns **Reveal** (the one shared reveal primitive), the reveal / never-reveal table, hover behavior, reduced motion, the duration/easing tokens, and *(Iteration 2)* the **product moments**: InsetToBleed, NumberHook, PinnedFigure. They're CSS scroll-driven, and the section is at the end of this file. Mobile-menu and BeforeAfter motion details stay with their components (`chrome.md`, `case-study.md`) and follow these tokens.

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
  revealY: 16, stagger: 0.08, maxStagger: 0.16,
  revealAmount: "some", revealMargin: "0px 0px -15% 0px", // was amount 0.15 (2026-11-24, a11y 1.4.10)
} as const;
```

No springs, no bounce (legacy `stiffness 200 / damping 20` retires).

## Reveal

- **The one reveal:** `opacity 0 → 1` + `y 16px → 0`, 600ms, `ease-quiet-out`, **once**, when any part of the block is 15% above the viewport's bottom edge (`amount: "some"`, `margin: "0px 0px -15% 0px"`). Never a fraction of the block: `amount: 0.15` (the pre-2026-11-24 value) can't be met by a block taller than viewport ÷ 0.15, so a long list at 320×256 never appeared (WCAG 1.4.10). No blur, scale, or x-offset. Stagger 80ms, ≤3 siblings (delay capped at 0.16s).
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
      viewport={{ once: true, amount: MOTION.revealAmount, margin: MOTION.revealMargin }}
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
| ~~CaseStudyTile as a whole `<article>` (tile 2; Flux tabled)~~ *Iteration 2: tiles no longer reveal; InsetToBleed is their one moment* | **Intro** (first viewport, LCP) |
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

- **No parallax** — anywhere, any amount. *(Amendment § 5 #24 overrules the brand guide's "≤8% on full-bleed images".)* `parallax-image.tsx` is retired. *(Iteration 2: a PinnedFigure pan inside a pinned frame isn't parallax. See Product moments.)*
- **No word-by-word or letter-by-letter reveal.** No blur-in. No `x` offsets or scale-in.
- **No custom cursor**, no grain, no floating orbs, no tickers, no scroll-hijacking, no looping/ambient animation. *(Iteration 2: pinning with `position: sticky` under native scroll isn't hijacking. That means no snap, no wheel or touch interception, and no speed change.)*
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

## Product moments (Iteration 2, approved by Tommy 2026-11-24; DD § 1.8.1, § 3.23–3.25)

> Approved by Tommy 2026-11-24, including every default: count from 0, pin thresholds, zoom 1.15× (1.1× if soft), tile 2 loses its Reveal, phone tiles end edge-to-edge, no polyfill. Not built yet. DD wins on any conflict.

A **product moment** is scroll-linked motion that explains or dramatizes evidence. It's never decoration. A case study is read once, so a few deliberate moments are allowed. Emil's frequency rule: rare means it can delight. Chrome and repeated UI stay as they are.

**Mechanism: CSS scroll-driven animations, no JS.** `animation-timeline: view()` / a named `view-timeline`, and every moment goes inside one gate:
```css
@supports (animation-timeline: view()) {
  @media (prefers-reduced-motion: no-preference) { /* keyframes use, timelines, ranges, runways, sticky */ }
}
```
- **Base styles are the final state.** Keyframes define only `from`, plus `fill-mode: both`. So there is **one static equivalent**, the finished composition (reduced motion and engines without scroll timelines; JS on/off doesn't matter, it's CSS).
- **Don't rely on the global sweep.** Chromium ignores time `animation-duration` on scroll timelines, so the 0.01ms sweep doesn't stop a scrub. The gate is the only off switch.
- **No `useScroll`, `useTransform`, `useReducedMotion`, or IntersectionObserver, and no JS-written `--progress`.** The three primitives are server components. Why not framer-motion: it needs hydration before anything moves, it runs on the main thread (Emil: shorthand `x`/`y`/`scale` aren't hardware-accelerated), and it sets pin heights after hydration, which is a layout shift.
- Probed 2026-11-24: supported in Chromium 159, WebKit 27.2, and Firefox 159. No polyfill.

**Tokens** (`:root`, mirrored in `MOTION.easeScrub` / `MOTION.scroll` for tests only):

| Token | Value | Use | Emil rule |
|---|---|---|---|
| `--quiet-ease-scrub` → `ease-quiet-scrub` | `cubic-bezier(0.5, 1, 0.89, 1)` | Entering scrubs (inset, line B, dots) | Entering → custom ease-out (gentler than the reveal curve, because it maps scroll distance) |
| `--ease-quiet-standard` | `cubic-bezier(0.4, 0, 0.6, 1)` | Pan, zoom | On-screen movement → ease-in-out |
| `linear`, `steps(12, jump-none)` | n/a | Counter digits, timeline rule | Progress / counters → linear |
| `--quiet-range-inset` | `entry 10% cover 55%` | InsetToBleed | n/a |
| `--quiet-hook-scrub` / `--quiet-pin-scrub` | `50svh` / `50svh` (ruled 2026-11-24; was 80 / 60) | Pinned distances | n/a |
| `--quiet-hook-complete` | `75%` | Hook motion ends; the last 25% is a hold | n/a |
| `--quiet-dot-from` | `0.6` | Dot fill from-scale | Never from `scale(0)` |
| `--quiet-inset-x/y` | `7% / 4%` | Inset from-state at ≥735px (≥79% visible) | Never from nothing |
| `--quiet-bleed-max` | `1100px` (wide) | Final width at ≥735px. Stays 1100 even after the 3840w sources land (A1); `100vw` needs a separate designer proposal to Tommy | n/a |

**The five moments:**

| # | Where | Primitive | Trigger | Animated | Distance | Static |
|---|---|---|---|---|---|---|
| M1 | `/` both tiles | InsetToBleed | `view()` on the wrapper | `clip-path` | ≈563–773px | Edge-to-edge at ≤734px. 1100 frame at ≥735px |
| M2 | Benefits, before Highlight | NumberHook `count` | Pinned `contain` | Odometer `translateY`, dots `opacity` + `scale` | 50svh | "11 of 96", 11 dots |
| M3 | Hiring, before Highlight | NumberHook `timeline` | Pinned `contain` | Rule `scaleX` (origin left), line B `clip-path` + `opacity` | 50svh | Both lines, full rule |
| M4 | Hiring, end of Solution | PinnedFigure `pan` | Pinned at ≥1069×700 | Media `translateY` | 50svh | End frame (role cards) |
| M5 | Benefits, end of Solution | PinnedFigure `zoom` | Pinned at ≥1069×700 | Media `scale(1 → 1.15)`, origin on the selector | 50svh | Zoomed end frame |

**Rules:**
1. Animate `transform`, `opacity`, and `clip-path` only, with one clipped element per moment.
2. **Above the fold:** only M1 may intersect the first viewport (tile 1, ≥79% visible at load, painted in the first frame). Hooks and pins sit ≥2 viewports down.
3. **CLS 0:** every box is reserved in CSS before paint, and runway heights live inside the gate.
4. **Pinning isn't hijacking:** native scroll, ≤50svh per pin, and ≤15% added page height at 1440×900 and 390×844 (a pin costs `stage − static block + scrub`, not just the scrub). A PinnedFigure that's the last child of a chapter takes `className="mb-0"`.
   - **Gates are in em** so a larger user font size raises them (WCAG 1.4.4): hooks pin at `min-height: 35em` (560px at 16px), PinnedFigure at `min-width: 66.8125em` (1069px, = `quiet-lg`) and `min-height: 43.75em` (700px). Media-query em follows the browser's default font size, not `:root` CSS. Both stages use `min-height: 100svh` + `safe center`, so text that outgrows the viewport starts under the nav and stays inside its runway.
5. **Scrubbing isn't parallax:** no layer moves at a different rate than the page to fake depth.
6. **No springs, no smoothing.** A scrub is 1:1 with scroll position, so it's interruptible by construction.
7. **Budget per case study:** ≤1 NumberHook + ≤2 image moments (BeforeAfter counts). Homepage: M1 only.
8. One moment per block, so a moment block never also Reveals.
9. `will-change: transform` only on PinnedFigure media and odometer strips. Never on `<header>`, `<nav>`, `<main>`, `<article>`.
10. `<body>` uses `overflow-x: clip`, not `hidden`, so sticky can't break.

# Portfolio "Quiet" colors — border axis

Dividers, hairlines, the focus ring, the chrome bottom edge, and the two outlines that keep the BeforeAfter control readable. Quiet is flat: borders are rare, decorative, and never the only boundary of an interactive control.

## Tokens

| Alias (CSS var → utility) | Primitive | Value | Role |
|---|---|---|---|
| `--color-quiet-hairline` → `border-quiet-hairline` | `--quiet-p-gray-300` | `#d2d2d7` | **Decorative dividers only:** footer top, PointList `stack` item separators, DetailList `stack` item separators, CaseStudyPager top. 1.51:1 on canvas / 1.38:1 on canvas-alt — decorative, not a UI boundary. |
| `--color-quiet-focus` (global `:focus-visible`) | `--quiet-p-blue-600` | `#0066cc` | The only focus treatment: `outline: 2px solid var(--color-quiet-focus); outline-offset: 3px`. 5.57 / 5.11 / 3.39 (Flux `#04131a`, Exhibit not built — Flux tabled) — all ≥3:1. **Iteration 2:** the ring is **not** re-pointed by study scopes. It measures 4.94 on the Hiring tint and 4.99 on the Benefits tint. |
| `--color-quiet-ink` → `outline-quiet-ink` / `ring-quiet-ink` | `--quiet-p-gray-950` | `#1d1d1f` | 1px outline on the BeforeAfter divider and 1px ring on its handle. The two-tone (canvas fill + ink outline) holds ≥3:1 on both light Cisco and dark Flux screenshots. |
| *(utility-internal)* `--quiet-p-black-6` | — | `rgb(0 0 0 / 0.06)` | Chrome bottom edge, **only** inside `@utility quiet-chrome`. Always on (no scroll JS). |

## When NOT to use border tokens here

- **Don't use `quiet-hairline` as the boundary of a control** (button, input, card that's clickable). 1.51:1 fails 3:1 non-text. There are no inputs in v1.
- **Don't put a focusable element inside a clip-path moment** (InsetToBleed, PinnedFigure frame). The clip cuts the 3px-offset ring. *(Iteration 2.)*
- **NumberHook dots and rule** (Iteration 2): empty dots and the rule track use `hairline` as a *fill*. They're decorative and `aria-hidden`, because the text carries the fact. Filled dots and the rule fill use the study accent (≥3:1).
- **Don't add hairlines as section-break ornaments.** No flanking rules, no rules under eyebrows, no `PlateRule`. White space is the divider. (Legacy `SectionBreak` numeral + gold rule is retired.)
- **Don't build focus with `box-shadow` or `ring-*`.** Outline only, so it survives forced colors. No component overrides the global ring or its 3px offset.
- **Don't remove the focus offset.** At 0 offset the ring sits against ink (3.02:1).
- **Don't use `quiet-link` as a border** except the dormant P3 pill Button (1px `quiet-link` border) — which doesn't exist in v1.
- **Don't add the chrome edge by hand** (`border-b border-black/5` on `<header>`). It lives inside the `quiet-chrome` utility.
- **Don't border images, cards, or plates.** Image edges read through `canvas-alt` plates, not strokes or shadows. White testimonial cards read against the `canvas-alt` testimonials band, not a stroke.

## Quick reference — common slots

- Footer top rule → `hairline`
- PointList / DetailList `stack` item separators → `hairline` (`border-t … pt-6` / `pt-8`)
- CaseStudyPager top → `hairline`
- Every focusable element → global `focus` outline (2px, 3px offset)
- Nav bottom edge → built into `quiet-chrome` (6% black)
- BeforeAfter divider outline / handle ring → `ink`, 1px
- Testimonial cards, Figure plates, Exhibit panel (not built — Flux tabled) → **no border**

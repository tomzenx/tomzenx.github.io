# Portfolio

Tommy Truong's personal portfolio — case studies, work highlights, and about.

Built with Next.js 16 (App Router), TypeScript, Tailwind CSS v4, Framer Motion, and shadcn/ui.

## Develop

```bash
npm install
npm run dev
```

Opens on http://localhost:3000.

## Structure

- `src/app/` — routes. Homepage at `/`, case studies at `/work/<slug>`, plus `sitemap.ts`, `robots.ts`, `manifest.ts`, `not-found.tsx`.
- `src/components/sections/` — homepage sections (hero, work, clients, about, testimonials)
- `src/components/layout/` — nav, footer
- `src/components/case-study/` — shared case-study cards and the next-case-study CTA
- `src/components/ui/` — reusable primitives (reveal, parallax, before/after, infinite slider, custom cursor)
- `src/lib/data.ts` — projects, clients, disciplines, testimonials (typed)
- `public/assets/` — case-study imagery, logos, resume

See [CLAUDE.md](./CLAUDE.md) for brand tokens, typography, motion conventions, and section rules.

## Deploy

Deployed on Vercel. `main` auto-deploys to production.

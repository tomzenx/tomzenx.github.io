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

- `src/app/` — routes (home, case studies, etc.)
- `src/components/sections/` — homepage sections (hero, work, clients, about, testimonials)
- `src/components/layout/` — nav, footer, case-study layout
- `src/components/ui/` — reusable primitives (reveal, parallax, before/after, infinite slider)
- `src/lib/data.ts` — projects, clients, disciplines
- `public/assets/` — case-study imagery, logos, resume

See [CLAUDE.md](./CLAUDE.md) for brand tokens, typography, motion conventions, and section rules.

## Deploy

Deployed on Vercel. `main` auto-deploys to production.

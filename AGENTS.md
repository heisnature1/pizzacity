# Project guide

This is the **Pizza City Ghana** web app: a Next.js (App Router) storefront with an
admin dashboard, styled with Tailwind CSS v4.

## Commands

- `npm run dev` — local dev server
- `npm run build` — production build (must pass before deploy)
- `npm run lint` — ESLint

## Architecture

- `src/app/(site)/*` — public storefront (home, menu, locations, order).
- `src/app/admin/*` — password-protected admin (login, menu, orders).
- `src/app/api/*` — menu / orders / auth routes.
- `src/components/*` — UI, including `components/ui/*` (Spinner, Skeleton,
  Reveal, TiltCard, ScrollProgress, Scene).
- `src/lib/*` — config, types, data layer, auth, Supabase helpers.
- `src/proxy.ts` — guards `/admin/*` (Next 16 proxy convention).

## Data layer

`src/lib/data.ts` reads menu and orders. When `SUPABASE_URL` and the keys are set
it uses Supabase; otherwise it falls back to in-memory seed data in `src/lib/seed.ts`.
Add new menu items via the admin dashboard (or seed data) — don't hard-code product
copy in components.

## Conventions

- Brand colours live in `src/app/globals.css` (`@theme`). Reuse them; don't add
  one-off hex values in components.
- Use the `.btn`, `.card`, `.chip`, `.input` component classes.
- Animations: scroll reveals via `<Reveal>`, 3D tilt via `<TiltCard>`, loaders via
  `<Spinner>`/`<Skeleton>`. Respect `prefers-reduced-motion` (handled globally).
- Keep the storefront professional and on-brand; avoid placeholder or demo copy.

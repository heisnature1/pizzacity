# Pizza City Ghana 🍕

A modern, fast storefront and admin dashboard for **Pizza City Ghana** — wood-fired
pizza, shawarma, burgers, wings, stir-fry noodles and thick milkshakes, served
across **Winneba, Cape Coast and Accra**.

> Bringing people together, one bite at a time.

## Features

- **Storefront** — home, full menu with category filtering, branch locations &
  hours, and a build-your-own order flow.
- **Admin dashboard** — password-protected area to manage the menu and order
  statuses.
- **Polished UI** — 3D hero scene, scroll-reveal sections, pointer-tilt cards,
  loading spinners and skeleton states.
- **Supabase-ready** — the data layer upgrades automatically from seed data to
  Supabase once environment variables are configured.

## Tech stack

- [Next.js](https://nextjs.org) (App Router) + React 19
- [Tailwind CSS v4](https://tailwindcss.com)
- [Supabase](https://supabase.com) (optional backend)
- Deployed on [Vercel](https://vercel.com)

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment variables

| Variable          | Required | Description                                  |
| ----------------- | -------- | -------------------------------------------- |
| `ADMIN_PASSWORD`  | No       | Admin dashboard password (defaults to `pizzacity`). |
| `SUPABASE_URL`    | No       | Enables the Supabase backend when set.       |
| `SUPABASE_ANON_KEY` | No     | Public anon key for Supabase.                |
| `SUPABASE_SERVICE_ROLE_KEY` | No | Service role key for admin writes.     |

Without Supabase configured, the app runs on an in-memory seed dataset.

## Scripts

| Command         | Description                  |
| --------------- | ---------------------------- |
| `npm run dev`   | Start the dev server.        |
| `npm run build` | Production build.            |
| `npm run start` | Serve the production build.  |
| `npm run lint`  | Lint with ESLint.            |

## Branches & deployment

- `main` — production, auto-deployed to Vercel.
- Feature work happens on short-lived branches and is merged via pull request.

## License

Internal use for Pizza City Ghana.

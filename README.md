# The Negotiator Group, Website Frontend (React + TypeScript + Tailwind + Vite)

The public website, being converted from the original hand-built HTML into a React app without changing
the design. The bespoke design system is ported verbatim into `src/styles/global.css`, so spacing,
typography, colours and animations match the original exactly. Tailwind is configured with the same
tokens for new utility work.

## Scripts
- `npm install` then `npm run dev` to develop
- `npm run build` to produce `dist/` (production)
- `npm run preview` to serve the build
- `npm run typecheck`, `npm run lint`, `npm run format`

## Structure
```
src/
  components/        reusable UI (Hero, layout/Nav, layout/Footer, layout/Logo, layout/Layout)
  pages/             route pages (Home converted; others being ported)
  config/            site.ts (contact details, brands, env)
  styles/            global.css (ported design system) + tailwind.css
  App.tsx            routes
  main.tsx           entry
```

## Environment
Copy `.env.example` to `.env`. Variables are build-time (`VITE_` prefix).

## Status
See `CONVERSION-STATUS.md`. The homepage hero, shared navigation and footer are converted and the build
passes. Remaining homepage sections and the other pages are being ported one by one.


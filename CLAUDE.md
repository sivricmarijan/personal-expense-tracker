# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Next.js Version Warning

**This project uses Next.js 16.2.6**, which may have breaking changes from your training data. Before writing any Next.js-specific code, read the relevant guide in `node_modules/next/dist/docs/`. Heed all deprecation notices.

## Commands

```bash
npm run dev      # Start dev server at http://localhost:3000
npm run build    # Production build
npm run start    # Run production server
npm run lint     # Run ESLint
```

No test framework is currently configured.

## Architecture

**Stack**: Next.js 16 App Router · React 19 · TypeScript (strict) · Tailwind CSS v4

All application code lives under `app/` using the Next.js App Router convention:
- `app/layout.tsx` — root layout; sets up Geist Sans/Mono fonts and global metadata
- `app/page.tsx` — home route (`/`)
- `app/globals.css` — Tailwind v4 import and CSS variable definitions for light/dark theming

Path alias `@/*` resolves to the project root (configured in `tsconfig.json`), so imports look like `@/app/components/...`.

Tailwind v4 is configured via `@tailwindcss/postcss` in `postcss.config.mjs` — there is no `tailwind.config.js`. CSS variables for theme tokens (`--background`, `--foreground`) are defined in `globals.css`.

This is an early-stage project with no backend, database, auth, or feature code yet.

# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## About

A prototype for the Work and Stay Agentur (WSA) Platform — a German government service for skilled professionals relocating to Germany. All content is currently static/mock data. GitHub as a content backend is planned but not yet implemented.

## Commands

```sh
bun install       # Install dependencies
bun dev           # Dev server at localhost:4321
bun run build     # Production build to ./dist/
bun preview       # Preview build locally
```

For GitHub Pages deployment, the `build:pages` script moves `index.html` into a versioned subdirectory — this is handled by CI, not local development.

## Architecture

**Routing**: Astro file-based routing. Each page in `src/pages/` maps to a route. All pages wrap in `src/layouts/Layout.astro`, which imports the Kern UX design system CSS and defines the shared header/footer via `AppShell.jsx`.

**React components**: Pages are `.astro` files that mount a single React app component each (e.g. `index.astro` → `IndexApp.jsx`). All React components use `client:only="react"` — there is no server-side React rendering.

**Design system**: [`@kern-ux/native`](https://kern.digitalservice.bund.de) is the German government UX library. Styling is done entirely via Kern CSS custom properties and inline styles — no Tailwind, no CSS modules. The `src/lib/kern.jsx` file is a local component library wrapping Kern tokens into reusable React components (Button, Card, Input, etc.).

**Base path**: The site is deployed to `https://digitalservicebund.github.io/wsa-prototype/{config.distDir}` (see `package.json#config.distDir`). Astro's `base` config (`import.meta.env.BASE_URL`) only covers `/wsa-prototype/` — the `distDir` segment is an extra layer added by the `build:pages` CI step. Use `APP_BASE_URL` from `src/lib/base.js` for all internal links instead of `import.meta.env.BASE_URL` directly. In dev it equals `BASE_URL`; in production it appends `distDir`.

**Mock data**: All user flows (the Amira Khan profile, IT professional visa results, etc.) use hardcoded example data. There is no API integration yet.

## Key Files

- `astro.config.mjs` — Astro config with React integration and GitHub Pages base path
- `src/lib/base.js` — Exports `APP_BASE_URL`: use this everywhere instead of `import.meta.env.BASE_URL`
- `src/lib/kern.jsx` — Local component library (Icon, Button, Card, Input, Select, Badge, etc.)
- `src/components/AppShell.jsx` — Shared masthead and footer used across all pages
- `.github/workflows/deploy.yml` — GitHub Actions deployment to GitHub Pages

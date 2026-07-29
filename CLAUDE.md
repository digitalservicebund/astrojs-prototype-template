# CLAUDE.md

This file provides guidance when working with code in this repository.

## About

A generic prototype template built with Astro, React, and `@kern-ux/native`. Designed as a starter snapshot for new government digital services and prototype projects.

## Pages & Routes

- `/` (`src/pages/index.astro`): Minimal index landing page describing the scope of the template.
- `/storybook` (`src/pages/storybook.astro`): Full interactive Kern UX component showcase.
- `/auth` (`src/pages/auth.astro`): SHA-256 password login page.

## Commands

```sh
bun install       # Install dependencies
bun dev           # Dev server at localhost:4321
bun run build     # Production build to ./dist/
bun preview       # Preview build locally
bun password <pw> # Update protected password in package.json
```

For GitHub Pages deployment, the `build:pages` script moves `index.html` into a versioned subdirectory — this is handled by CI, not local development.

## Architecture

**Routing**: Astro file-based routing. All pages wrap in `src/layouts/Layout.astro`, which imports the Kern UX design system CSS and enforces authentication checks.

**React components**: Pages mount React app components (e.g. `index.astro` → `IndexApp.jsx`, `storybook.astro` → `StorybookApp.jsx`). All React components use `client:only="react"`.

**Design system**: [`@kern-ux/native`](https://kern.digitalservice.bund.de) is the German government UX library. Styling uses Kern CSS custom properties and utility classes. The `src/lib/kern.jsx` file provides React wrapper components (Button, Card, Input, Select, Badge, Alert, Icon, ProgressBar, SectionCard, DescriptionList, KernWappen, etc.).

## Key Files

- `astro.config.mjs` — Astro config with React integration
- `src/lib/kern.jsx` — React component library wrapping `@kern-ux/native`
- `src/components/IndexApp.jsx` — Minimal index landing page component
- `src/components/StorybookApp.jsx` — Storybook component showcase app
- `src/components/AuthApp.jsx` — Authentication application
- `src/components/AppShell.jsx` — Shared masthead and footer
- `.github/workflows/deploy.yml` — GitHub Actions deployment to GitHub Pages

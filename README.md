# Kern / AstroJS Prototype Template

A generic prototype starter template built with Astro, React, and `@kern-ux/native`. This template serves as a foundation for building new German government digital service prototypes with built-in component wrappers and password protection.

## Pages & Structure

- `/` – Minimal index landing page describing the template scope.
- `/storybook` – Interactive Storybook showcase of all components in `src/lib/kern.jsx`.
- `/auth` – Built-in password login flow.

## Features

- **Kern UX Design System**: Pre-configured with `@kern-ux/native` styles, typography, and icons.
- **Component Showcase (Storybook)**: Interactive showcase of all components in `src/lib/kern.jsx` (Buttons, Inputs, Select, Checkboxes, Alerts, Badges, Progress Bars, Cards, Description Lists, Icons, KernWappen).
- **Built-in Auth Flow**: Password protection via SHA-256 client hash check (`/auth`).

## Setup

```bash
git clone --recurse-submodules <repo-url>
cd astrojs-prototype-template
bun install
```

## Development Commands

| Command | Description |
| :--- | :--- |
| `bun dev` | Start local dev server at `http://localhost:4321` |
| `bun run build` | Build production site to `./dist/` |
| `bun run preview` | Preview production build locally |
| `bun password <newPw>` | Update UI access password hash in `package.json` |

## Password Protection

The prototype features front-end password protection via SHA-256 hash comparison. To change the password:

```bash
bun password myNewPassword
```

# Kern/AstroJS Prototype

A prototype built with Astro and GitHub as a content backend, this is a working experiment to validate UI patterns, content structures, and user flows.

## Setup
### Checkout repo with submodules recursively

```
git clone --recurse-submodules <repo-url>
```

### Install
| Command           | Action                                      |
| :---------------- | :------------------------------------------ |
| `bun install`     | Install dependencies                        |
| `bun dev`         | Start local dev server at `localhost:4321`  |
| `bun run build`   | Build production site to `./dist/`          |
| `bun run preview` | Preview build locally before deploying      |

## Github Pages

The URL where the project is built/dist could be found in `package.json#config.distDir`

```
→ https://digitalservicebund.github.io/wsa-prototype/{config.distDir}
```

## Password protection

The app is currently protected via a front-end based hash comparison. It is not considered secure, as the content can still be viewed by someone who knows where to look. For the purpose of this demo, this is an accepted risk.

### Change password

```
bun password myNewPassword # updates package.json
```

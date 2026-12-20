<div align="center">

# Forge Website

<a href="https://forge.warpgogol.com/">
  <img src="./public/images/og-card.png" alt="Forge — the control layer for agent-built software" width="1200" />
</a>

<p>
  <strong>The public website for <a href="https://github.com/syrokomskyi/forge">Forge</a>, the control layer for agent-built software.</strong>
</p>

<p>
  <a href="https://forge.warpgogol.com/">Live site</a> ·
  <a href="https://github.com/syrokomskyi/forge">Forge repository</a> ·
  <a href="https://www.npmjs.com/package/@warpgogol/forge">npm package</a>
</p>

<p>
  <a href="https://github.com/syrokomskyi/forge-website/actions/workflows/deploy.yml"><img alt="Deploy to GitHub Pages" src="https://github.com/syrokomskyi/forge-website/actions/workflows/deploy.yml/badge.svg?branch=main" /></a>
</p>

</div>

## What lives here

This repository contains the source of [forge.warpgogol.com](https://forge.warpgogol.com/) — the public product site for Forge. It is not the Forge runtime repository; the tool itself lives at [syrokomskyi/forge](https://github.com/syrokomskyi/forge).

The site is built as static HTML first and progressively enhanced in the browser:

- a focused landing narrative for Forge and agent-built software;
- a conversational installation path alongside the terminal-oriented workflow;
- live npm version and download figures at build time, with pinned offline fallbacks;
- a typed documentation collection with build-time validation;
- canonical metadata, Open Graph assets, robots.txt, and a deterministic sitemap served in development and production.

## Technology

- [Astro](https://astro.build/) static output, MDX, and typed content collections
- Plain semantic HTML in `.astro` routes — no client-side framework hydration
- Vanilla CSS custom properties and layout styles
- GSAP and Lenis as progressive enhancement only; content remains readable without JavaScript
- Vitest for unit-level test infrastructure
- Node.js 24 and pnpm 11

## Develop

Prerequisites: Node.js 24 and Corepack-enabled pnpm.

```sh
corepack enable
pnpm install
pnpm dev
```

The local server is printed by Astro, normally `http://localhost:4321/`.

## Quality gates

```sh
pnpm check   # Astro diagnostics and TypeScript checks
pnpm build   # static production build into dist/
pnpm test    # Vitest
```

Run all three before publishing or opening a pull request.

## Project structure

| Path                     | Purpose                                                                               |
| ------------------------ | ------------------------------------------------------------------------------------- |
| `src/pages/index.astro`  | The landing page narrative, interaction model, and progressive-enhancement scripts    |
| `src/layouts/Base.astro` | Root HTML document, metadata, canonical URLs, fonts, favicon, and OG/Twitter contract |
| `src/content/docs/`      | Markdown/MDX documentation entries                                                    |
| `src/content/research/`  | Markdown/MDX research artifact editions                                               |
| `src/pages/research/`    | Research index and scholarly article routes                                           |
| `src/content.config.ts`  | Typed content collection schemas                                                      |
| `src/styles/`            | Design tokens, base styles, and page-specific CSS                                     |
| `public/`                | Static assets served as-is, including images and robots.txt                           |
| `tests/`                 | Vitest test entry points                                                              |

## Content

Documentation entries live in `src/content/docs/` and research artifact editions live in `src/content/research/`. Both collections must satisfy the schemas in `src/content.config.ts`:

```md
---
title: Welcome
description: Short page summary.
order: 1
---
```

Because collections are typed and pages are generated at build time, malformed content fails the build instead of rendering a partial page. Research entries additionally carry archival identity, publication date, version, DOI, license, author metadata, keywords, and software-scope boundaries; the archival PDF and data bundle remain on Zenodo rather than being vendored into this repository.

## Deployment

The site deploys to GitHub Pages through `.github/workflows/deploy.yml`:

- production URL: `https://forge.warpgogol.com/`
- publishing branch: `main`
- output: static files in `dist/`
- triggers: pushes to `main` and manual workflow dispatch

Pushes to `develop` do not publish the site. The custom domain is managed in the repository's GitHub Pages settings; no `public/CNAME` file is used. The production origin is declared explicitly in `astro.config.ts`, and the site is served from the domain root without a `base` path.

## Repository governance

This is a Forge managed product. It intentionally does not install `@warpgogol/forge` as a product-local dependency and does not treat a product-local Forge binary as authority. Forge governance commands belong to the business control-plane checkout and target this repository with `--product forge-website`.

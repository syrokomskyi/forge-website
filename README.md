# forge-website

An Astro site governed by Forge — created with
`forge create --profile forge-astro/astro-site`.

## Prerequisites

- Node.js 24+
- pnpm 10+

## Setup

```sh
pnpm install
```

## Commands

- `pnpm dev` — local dev server
- `pnpm check` — astro check (types + diagnostics)
- `pnpm build` — production build into `dist/`
- `pnpm test` — vitest unit tests
- `pnpm exec forge astro.config.validate` — forge quality gates

## Structure

- `src/content/docs/` — typed documentation collection (schema in `src/content.config.ts`)
- `src/pages/` — routes, plain semantic HTML in `.astro` files
- `src/styles/tokens.css` — design tokens (plain CSS custom properties — no framework)

## Deploy

`.github/workflows/deploy.yml` deploys to GitHub Pages. It is scaffold
content — delete or replace it when deploying elsewhere. Remember to
set the real production origin in `astro.config.ts` `site`.

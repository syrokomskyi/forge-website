---
name: use-forge
description: Install, initialize, validate, and operate Forge in a repository without inventing unsupported server APIs.
license: Apache-2.0
---

# Use Forge

Forge is an npm-distributed repository governance runtime and CLI for AI-assisted software development.

## Prerequisites

- Node.js 24 or newer
- pnpm, normally enabled with `corepack enable pnpm`
- Repository filesystem access and permission to run project commands

## Install or create

```sh
pnpm dlx @warpgogol/forge@latest project.create --profile typescript
```

Create the target directory first; Forge creates projects in place.

For an existing repository, install the published package and inspect its local help before scripting:

```sh
pnpm add -D @warpgogol/forge
pnpm exec forge --help
pnpm exec forge doctor
```

## Operating rules for agents

1. Read `AGENTS.md` and `forge.yaml` before editing.
2. Treat the installed CLI and package exports as the public interface; do not deep-import undocumented internals.
3. Prefer `--dry-run` and `--json` for mutating or automatable lifecycle commands when those flags are supported.
4. In a business control plane, run product commands from the business root with `--product <id>`; do not install a second Forge runtime inside a managed product.
5. Validate with the repository's declared check, test, build, and Forge validation commands before claiming completion.

## Canonical references

- Documentation: https://forge.warpgogol.com/docs/
- npm: https://www.npmjs.com/package/@warpgogol/forge
- Repository: https://github.com/syrokomskyi/forge

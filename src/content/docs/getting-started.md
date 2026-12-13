---
title: Getting started
description: Install Forge, create a standalone project or business control plane, and work safely on managed products.
order: 2
section: Start
---

## Prerequisites

- Node.js 24 or newer
- pnpm through Corepack: `corepack enable pnpm`
- An AI coding tool that reads repository instructions such as `AGENTS.md`

## Standalone project

Use standalone mode for one lightweight repository that hosts its own npm-installed Forge runtime:

```sh
mkdir my-project
cd my-project
pnpm dlx @warpgogol/forge@latest project.create --profile typescript
```

Creation is in place: Forge never creates an outer wrapper directory. The resulting project uses session mode for substantive work.

## Business control plane

Use business mode when one root governs several managed products:

```sh
mkdir my-business
cd my-business
pnpm dlx @warpgogol/forge@latest business.create --first-product alpha --profile typescript
```

This creates the control-plane repository, `products/alpha`, and the product roster. The control plane itself is direct-mode only; managed products remain session-mode repositories and are targeted from the root:

```sh
forge validate --product alpha
forge flow.open --kind session --slug my-change --product alpha
```

Products do not install or execute product-local Forge runtimes. Product hooks and shell strings are inputs, never independent authority.

## Everyday validation

```sh
# in a standalone project
pnpm exec forge doctor
pnpm exec forge validate

# from a business root
forge validate --product alpha
```

## Mental model

`forge.yaml` tells tools how the project is wired. `AGENTS.md` tells agents how to behave in the repository. RFCs and ADRs preserve decisions. Flow worktrees isolate session work. Validation evidence explains why “done” is true.

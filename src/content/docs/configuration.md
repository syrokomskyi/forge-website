---
title: forge.yaml configuration
description: The project contract schema — project metadata, paths, bindings, skill packs, correctness, and policy surface.
order: 4
section: Reference
---

`forge.yaml` is the project contract. It is read with `AGENTS.md` at the start of agent work and tells Forge how the repository is wired.

## Minimal shape

```yaml
schema: forge/config@1
project:
  name: my-project
  stack: [typescript]
  packageManager: pnpm
paths:
  rfcsDir: docs/rfcs
  adrsDir: docs/adrs
  skillsDir: .agents/skills
bindings:
  schema: forge/bindings@1
  commands:
    validateRfc: "forge rfc.validate {id} --json"
    typecheck: "pnpm run build:check"
    test: "pnpm test"
  paths:
    invariantsFile: docs/architecture-dna.md
  terminology:
    invariants: DNA
```

## Core fields

| Field                    | Meaning                                             |
| ------------------------ | --------------------------------------------------- |
| `project.name`           | Project name used in generated instructions and CI  |
| `project.stack`          | Stack identifiers understood by profiles/plugins    |
| `project.packageManager` | Currently `pnpm`                                    |
| `paths.rfcsDir`          | RFC document directory, default `docs/rfcs`         |
| `paths.adrsDir`          | ADR document directory, default `docs/adrs`         |
| `paths.skillsDir`        | Deployed skills directory, default `.agents/skills` |

## Bindings

`bindings.commands` maps logical operations to project commands. Placeholders such as `{id}` are substituted when a binding is resolved. In managed products these strings are data inputs to the central runtime, not independent authority.

`bindings.paths` names semantic locations such as `invariantsFile`, review, handoff, session, Compass, and correctness-manifest paths.

## Skill packs

```yaml
skillPacks:
  - prefix: wg
    dir: packages/my-skills/skills
```

A pack requires a `forge.plugin.yaml` manifest. The `fo` prefix is reserved for Forge's portable skills.

## Correctness and policy

High-assurance repositories can declare a correctness contour and a policy surface:

```yaml
correctness:
  mode: warn # warn | enforce | exempt
  tier: standard # standard | high | formal
policy:
  mutable: [project, forge, moves]
  additive: [bindings, paths, loopMetrics]
  freezeFiles:
    - "hooks/**"
    - ".github/workflows/**"
```

The runtime schema validator is authoritative. This page is the human-readable contract, not a replacement for running `forge validate`.

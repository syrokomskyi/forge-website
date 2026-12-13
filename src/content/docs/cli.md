---
title: CLI reference
description: The Forge command-line surface grouped by workflow, with stable invocation patterns and links to canonical runtime help.
order: 3
section: Reference
---

The binary is `forge`. Installed builds are the authority for exact flags; run `forge --help` or `forge <command> --help` when automation depends on details. Most commands accept `--json`; mutating lifecycle commands support `--dry-run` where the cost of a mistake is high.

## Project and business lifecycle

```sh
forge project.create --profile <profile>
forge business.create --first-product <id> --profile <profile>
forge business.project.create --id <product> --profile <profile>
forge business.project.adopt --id <product> --from <path>
forge business.project.extract --id <product> --to <path>
forge validate [--product <id>]
forge doctor
forge upgrade [--dry-run]
forge dev
forge build
```

## Flow lifecycle

```sh
forge flow.open --kind session --slug <slug> [--product <id>]
forge flow.status [--product <id>]
forge flow.check [--product <id>]
forge flow.integrate [--product <id>]
forge flow.discard [--product <id>]
forge flow.peers [--product <id>]
```

Flow uses fixed branches and separate worktrees. Business roots do not open control-plane autosessions; product sessions are opened deliberately with `--product`.

## Decisions and architecture

```sh
forge rfc.list
forge rfc.create --title <title> --kind <kind>
forge rfc.validate
forge rfc.acceptance.run --id <rfc-id>
forge rfc.implement.stamp --id <rfc-id> --implementation-commit <sha>
forge adr.list
forge adr.create
forge adr.validate
forge adr.archive
forge plan.archive
forge audit.archive
```

## Skills, agents, and instructions

```sh
forge skill.validate
forge skill.list
forge skill.doc-sync [--write]
forge agents.generate
forge instructions.budget.validate
```

## Repository quality and evidence

```sh
forge compass.inventory
forge compass.validate
forge correctness.manifest.validate
forge correctness.audit --base <sha>
forge correctness.gate --base <sha>
forge public-surface.validate
forge codebase.measure [--json]
forge session.validate
forge session.list
forge metrics.aggregate
```

## Configuration and plugins

```sh
forge profile.validate
forge plugin.validate
forge plugin.discover
forge scaffold
forge port.scaffold
forge port.validate
forge pinned.validate
forge pinned.init
```

## Advanced surfaces

Forge also contains governed surfaces for specifications, program packets, conformance, formal proofs, queue processing, context assembly, trajectory memory, telemetry, and system federation. They are intentionally advanced: use the installed CLI help and the repository reference documentation before scripting against them.

The programmatic module documentation lists the public import boundary. Internal commands that are not exported as modules should be driven through the CLI rather than imported by path.

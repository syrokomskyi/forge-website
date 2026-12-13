---
title: Programmatic API
description: Supported TypeScript imports for Forge modules, config loading, command execution, types, and the skill registry.
order: 5
section: Reference
---

`@warpgogol/forge` exposes module factories, config helpers, the skill registry, and canonical types. The CLI remains the correct interface for internal or non-exported modules.

## Execute a command module

```ts
import { createForgeRfcModule, type ForgeLogger, type ForgeRuntimeContext } from "@warpgogol/forge";

const logger: ForgeLogger = {
  section: console.log,
  info: console.log,
  warn: console.warn,
  error: console.error,
  success: console.log,
};

const context: ForgeRuntimeContext = {
  workspaceRoot: process.cwd(),
  logger,
  dryRun: false,
  outputFormat: "json",
};

const rfcModule = await createForgeRfcModule();
const rfcValidate = rfcModule.commands.find((c) => c.name === "rfc.validate");
const result = await rfcValidate?.execute({ argv: [], flags: {} }, context);
```

`ForgeCommandResult` carries `exitCode`, `summary`, optional `data`, `nextSteps`, and timing information.

## Config and bindings

```ts
import { loadForgeConfig, resolveBinding } from "@warpgogol/forge";

const config = loadForgeConfig(process.cwd());
const command = resolveBinding(config, "commands.validateRfc", { id: "RFC-0001" });
```

## Public module families

Public factories cover core project operations, RFCs, ADRs, plans, audits, missions, specs, program packets, workflows, naming, Compass, explorations, notes, flow, and system coordination. `forgeCompassModule`, `forgeWerkstattModule`, and `forgePluginModule` are exported constants.

Use `module.commands` and `module.pipelines` directly. Consumers should not implement the internal registry interface merely to inspect a module.

## Skills registry

```ts
import { FORGE_SKILLS } from "@warpgogol/forge";

for (const skill of FORGE_SKILLS) {
  console.log(skill.name, skill.description);
}
```

## Boundary rule

Deep imports that are not listed in `package.json` exports are internal. They may change without being treated as public API. If a command is not exposed through a supported module, invoke the `forge` CLI instead.

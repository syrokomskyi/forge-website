---
title: Agent skills catalog
description: The portable Forge skill pack — idea pipelines, review, architecture, memory, testing, triage, exploration, and process workflows.
order: 6
section: Agents
---

Forge ships 41 portable skills: 34 `fo-` skills, 4 shared skills, and 3 meta skills. A skill is a directory containing `SKILL.md` with typed frontmatter; agents invoke the skill when the operator's request matches its described workflow.

## Idea pipeline

`fo-idea`, `fo-idea-audit`, `fo-idea-create-rfc`, `fo-idea-create-adr`, `fo-idea-plan`, `fo-idea-enhance`, `fo-idea-implement`, `fo-idea-status`, plus the direct shortcuts `fo-idea-i-just-want-to-see-the-plan` and `fo-idea-i-just-want-to-see-the-result`.

## Review and architecture

`fo-review`, `fo-fix`, `fo-architecture`, `fo-design-summit`, `fo-extract-dna`, and `fo-compass-annotate` keep implementation aligned with the repository's explicit design memory.

## Session and memory

`fo-session-retro`, `fo-session-save`, `fo-handoff`, `fo-memory-sync`, and `fo-knowledge-distill` preserve useful knowledge beyond a single chat window.

## Testing, reproduction, and triage

`fo-add-tests`, `fo-reproduce`, `fo-triage`, and `fo-qa` turn defect reports into verified reproduction and durable fixes.

## Exploration, specs, and system work

`fo-explore`, `fo-spec-ingest`, `fo-outbox`, `fo-system-dispatch`, and `fo-task-run` cover uncertain design work, external specifications, and multi-product dispatch.

## Process and shared skills

`fo-step-commit`, `fo-doc-audit`, `fo-harvest`, and `fo-doctor` support disciplined execution. Shared skills include `grilling`, `my-preferences`, `windows-ai-tooling`, and `writing-great-skills`. Meta skills are `forge-bootstrap`, `port-to-forge`, and `skill-create`.

## Validation

```sh
forge skill.validate
forge skill.list
forge plugin.validate
```

Project-local packs use a non-`fo` prefix and declare their own `forge.plugin.yaml` manifest.

---
title: Machine interfaces
description: The static machine-readable surfaces published by forge.warpgogol.com, and the server-backed interfaces deliberately not faked.
order: 7
section: Agents
---

This website is a static product site. Its machine interfaces are therefore read-only discovery artifacts. They are honest by construction: every advertised path exists as static content, and no endpoint claims server-side behavior that GitHub Pages cannot provide.

## Published surfaces

| Path                                           | Purpose                                                              |
| ---------------------------------------------- | -------------------------------------------------------------------- |
| `/llms.txt`                                    | Concise LLM-oriented site map and product summary                    |
| `/llms-full.txt`                               | Expanded static knowledge brief for agents                           |
| `/.well-known/agent.json`                      | Read-only agent surface manifest                                     |
| `/.well-known/agent.openapi.json`              | OpenAPI 3.1 description of the static machine-readable GET resources |
| `/.well-known/api-catalog`                     | RFC 9264 `linkset+json` discovery catalog                            |
| `/.well-known/agent-skills/index.json`         | Agent Skills discovery index                                         |
| `/.well-known/agent-skills/use-forge/SKILL.md` | Agent-facing instructions for installing and using Forge             |
| `/schemas/agent-surface.schema.json`           | JSON Schema for this site's read-only agent manifest                 |
| `/schemas/forge-config.schema.json`            | Informative editor-oriented schema for the core `forge.yaml` shape   |
| `/auth.md`                                     | Authentication posture: anonymous read-only access, no registration  |
| `/sitemap-index.xml`                           | Deterministic XML sitemap served in dev and production               |
| `/robots.txt`                                  | Crawl permission and sitemap discovery                               |

HTML pages also carry canonical URLs, Open Graph/Twitter metadata, and Schema.org JSON-LD.

## Deliberately absent

The site does **not** advertise MCP, A2A, OAuth registration, agent actions, vector search, content negotiation, or write endpoints. Those require a server runtime and honest state/side-effect semantics. Publishing their paths on a static host would be technical theater, not technical quality.

## Consumption contract

Agents should treat `/.well-known/agent.json` as the root discovery document, follow `llms.txt` for human-language context, and use the documentation pages as the stable public explanation. The published package and public repository remain authoritative for runtime behavior.

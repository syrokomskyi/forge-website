# Launch program — approved by operator, execute autonomously

Operator directive: implement everything from the improvement inventory. Do not distract the operator — resolve autonomously what's resolvable; operator-side steps (GitHub settings clicks) go into a single consolidated checklist at the end.

## Ordered work program

1. **Publishing** — enable GitHub Pages via `gh api` (fallback: one-line operator instruction), set real `site:` in astro.config.ts, get develop content to the deploy trigger (main or retarget workflow), verify the live URL responds and renders.
2. **Social card + meta** — og-card generation is operator's (image-specs.md), but everything else is ours: og/twitter meta tags, title/description audit, favicon size set, canonical URL.
3. **Proof content** — live npm version + GitHub stars at build time; replace static stat strings; "without Forge / with Forge" contrast section; link to a real RFC/AGENTS.md artifact.
4. **Technical hygiene** — font subsetting, preload criticals, LCP check (web-perf), sitemap.xml, robots.
5. **Clockwork degradation** — verify low-end performance, graceful degradation if needed.
6. **FAQ / how-it-works** — evaluate after 1-4 land.

## Verification baseline

- preview: `pnpm build` + serve dist; playwright against system chrome (`channel: "chrome"`), executablePath unavailable browsers
- flow discipline: `forge flow.open --kind session --slug <slug>` → work in worktree → commit → `./node_modules/.bin/forge flow.integrate --json` (never pnpm exec, never timeout wrapper)
- push is operator's — unless operator pre-authorized in this directive (publishing implies pushing main; treat as authorized for the publishing step only)

## Context notes

- HEAD at program writing: 04d445b (eight-model clockwork integrated)
- pin-release jump: anticipatePin applied, NOT visually verified — check first
- old forge-site fate: still open, fold into publishing decision

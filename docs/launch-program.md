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
- ~~old forge-site fate~~ — RESOLVED 2026-12-03: operator archived forge-site; forge-website is the only site repo. Site links target the product repo syrokomskyi/forge — verified correct

---

## Execution log — 2026-12-03

Program executed in full. Live at https://syrokomskyi.github.io/forge-website/ since 2026-12-03.

### Standing operational note: push-triggered Actions do not fire in this repository

Diagnosed 2026-12-03: the repository emits **no events at all** — not for SSH pushes,
not even for refs created through GitHub's own REST API (verified with a probe branch).
Control repos under the same account emit PushEvents normally. Consequence: no workflow
with `on: push` can ever trigger here — this is GitHub-internal state, not fixable from
the repo side. The repo was created 2026-12-03T09:18Z; events pipelines of very new
repositories occasionally provision late, so re-check by watching whether a push spawns
runs before assuming permanence.

**Standing ship procedure until it heals:**

1. `flow.digest` → `flow.push --digest <id> --accept-verifier-trailers <hash>` as usual
2. Immediately after pushing to main: `gh workflow run deploy.yml`
3. Watch: `gh run list --workflow=deploy.yml --limit 1`

If that ever becomes permanent, options are a GitHub support ticket or recreating the
repository (it was hours old at diagnosis, no external community — recreation cost ~zero,
but requires explicit operator approval).

### Pin-boundary note

The problem-section pin once jumped 50–190px on re-engagement with Lenis smoothing.
Fixed with `ScrollTrigger.normalizeScroll(true)` + `ScrollTrigger.refresh()` after the
font-fit pass — measured continuity at the boundary is now within frame-granularity
(0px down, no positive excursion up). If pinning behavior is ever touched, re-verify
with the wheel-walk probe, not by eye.

## Addendum 2026-12-03 — the escape push does not promote main

When FLOW-PUSH-08/15 forces the operator-sanctioned escape
(`FORGE_FLOW_OP=push git push origin develop main`), the push moves only
the refs you name — and if local `main` was never fast-forwarded to the
integrated develop head, production silently builds the pre-fire state.
Cost today: the first post-fire deploy published the molten seam while
develop carried the entire living-fire line.

Correct escape sequence:

```bash
git branch -f main develop            # main is never checked out here — safe
FORGE_FLOW_OP=push git push origin develop main
gh workflow run deploy.yml            # dispatch AFTER both refs are out
```

Never dispatch before confirming `git log --oneline -1 origin/main` shows
the intended head — a queued workflow builds whatever main was at its
start.

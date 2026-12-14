# CLAUDE.md

Next.js 16 (App Router) + React 19 + Tailwind v4 personal portfolio. One route (`/`).

## Design system

- **[DESIGN.md](./DESIGN.md) is the source of truth** for tokens, components and visual rules. Read it before any UI work. Don't restate its values from memory; look them up.
- **Follow DESIGN.md's [Component rules](./DESIGN.md#component-rules)**: tokens only, reuse first, one component per folder in `src/components/ui/`, tests for every shared component, accessible by default.
- Known gaps between DESIGN.md and the code are tracked in [design-audit.md](./design-audit.md) and the "Consolidate design system" GitHub issue. Don't fix unrelated audit items in passing; each has its own issue.
- **Look at your UI changes in the browser** with the Playwright MCP (`browser_*` tools) at 390px and 1440px before calling them done.

### Definition of done for UI work

1. Unit and Playwright tests pass: `npm run test:e2e` (visual baselines, axe, and component fixture tests; see DESIGN.md Component rules §4).
2. `npx impeccable detect` is clean: run it against the running app at both viewports (`npx impeccable detect http://localhost:3100 --viewport 390x844` and `--viewport 1440x900`), not just `src`, which is a regex-only pass.
3. DESIGN.md matches the code. If you added or changed a token or component, update DESIGN.md (`/impeccable document`, merge mode) in the same PR.
4. **Screenshot diffs:** if a diff is intentional, update the snapshot (`npm run test:e2e:update`) and explain in the PR what changed visually and why. **Never update snapshots just to make a test pass.** The same applies to the a11y baseline (`npm run test:a11y:update`): update it only to record a fix, never to accept a new violation.

## Agent skills

### Issue tracker

Issues and specs live in GitHub Issues for `bliu217/portfoliov4` (via `gh`). See `docs/agents/issue-tracker.md`.

### Triage labels

The default five-role vocabulary (`needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`). See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: `GLOSSARY.md` + `docs/adr/` at the repo root, created lazily. See `docs/agents/domain.md`.

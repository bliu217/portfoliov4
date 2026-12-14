# Design audit

Living record of design-system inconsistencies and accessibility debt for
portfoliov4. Source of truth for values is [DESIGN.md](./DESIGN.md); this file
tracks where the code does not yet match it.

- Baselines captured: 2026-12-13, before any cleanup (git commit
  "Capture visual + a11y baselines").
- Pages: `/` (the only route). Viewports: mobile 390×844, desktop 1440×900. Engine: Chromium.

## 1. Accessibility (axe-core)

Scanned with `@axe-core/playwright`, tags `wcag2a wcag2aa wcag21a wcag21aa wcag22aa best-practice`.
These are **recorded, not failing**: `tests/e2e/a11y-baseline.json` holds them, and
`tests/e2e/a11y.spec.ts` fails only on violations not in that file. After fixing one, run
`npm run test:a11y:update` so it can't regress.

| # | Rule | Impact | WCAG | Viewports | Element / file | Detail |
|---|------|--------|------|-----------|----------------|--------|
| A1 | `color-contrast` | serious | 1.4.3 (AA) | desktop | Inactive "Projects"/"Experiences" tab, `src/components/ProjectsAndExperiences.tsx:12-31` | `opacity-25` on `#f8f8f8` over `#0c0c0c` renders `#474747`: **2.1:1**, needs 3:1 for large text. |
| A2 | `link-name` | serious | 2.4.4, 4.1.2 (A) | both | Spotify icon link, `src/components/SpotifyRecentlyPlayed.tsx:10-18` | `<a>` contains only an icon, no accessible name. |
| A3 | `page-has-heading-one` | moderate | best practice | both | `src/app/page.tsx` | No `<h1>`. "Bernard" in `TitleBox.tsx:7` is a `<div>`; all section titles are `<div>`s. |
| A4 | `target-size` | serious | 2.5.8 (AA) | both | Carousel dots, `src/components/ArtCarousel.tsx:159-169` | Dots are 8×8px (`w-2 h-2`); minimum is 24×24 (or 24px spacing). |

Axe did not flag the following; they come from reading the code, and the
cleanup issues should cover them too:

| # | Issue | File |
|---|-------|------|
| A5 | Opening an artwork is a click handler on a `<div>`: not focusable, no role, no keyboard access. | `ArtCarousel.tsx:125-130` |
| A6 | Art modal has no `role="dialog"`/`aria-modal`, no focus move or trap, focus is not returned on close. | `ArtCarousel.tsx:176-212` |
| A7 | No visible focus styles anywhere (no `focus-visible:` utilities in the codebase). | all interactive components |
| A8 | Tab switchers are plain buttons: no `role="tablist"`/`tab`/`aria-selected`, state shown by opacity only. | `ProjectsAndExperiences.tsx:11-32`, `InfoCard.tsx:32-63` |
| A9 | InfoCard inactive tabs use `opacity-25` on a translucent `mix-blend-mode: screen` surface, so axe can't compute contrast ("incomplete"), but it is visibly below 3:1. | `InfoCard.tsx:35,45,55` |
| A10 | Email "button": the `onClick` is on the `<FontAwesomeIcon>` SVG, not the `<button>`, and the button has no accessible name (only a hover tooltip). Keyboard Enter does nothing. | `Links.tsx:53-68` |
| A11 | Social links' names come only from a hover tooltip `<span>`: fine for screen readers, but tooltips never show on keyboard focus or touch. | `Links.tsx:14-52` |
| A12 | `target="blank"` (typo for `_blank`) with no `rel="noopener noreferrer"`. Every click reuses one tab named "blank". | `Links.tsx:16,29,42`, `SpotifyRecentlyPlayed.tsx:12` |
| A13 | Images with filename-style alt text: `alt="album-image"`, `alt="cursor"` etc., and "Art 1…n". | `SpotifyRecentlyPlayed.tsx:22`, `MostUsedApps.tsx:159,172`, `ArtCarousel.tsx:133` |
| A14 | Marquee duplicate set is announced twice to screen readers (second set not `aria-hidden`), and the rAF motion ignores `prefers-reduced-motion`. Same for the gradient blobs and `blink-glow`. | `MostUsedApps.tsx:166-178`, `GradientBackground.tsx`, `globals.css:83-99` |

<!-- Sections 2+ (token and component inconsistencies) are added in Phase 2. -->

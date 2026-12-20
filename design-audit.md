# Design audit

Living record of design-system inconsistencies and accessibility debt for
portfoliov4. Source of truth for values is [DESIGN.md](./DESIGN.md); this file
tracks where the code does not yet match it.

- Baselines captured: 2026-12-13, before any cleanup (git commit
  "Capture visual + a11y baselines").
- Pages: `/` (the only route). Viewports: mobile 390×844, desktop 1440×900. Engine: Chromium.

## Decisions (2026-12-13)

Canonical values chosen after the Phase 2 review. Where a row below says
"Decide", this table settles it; everywhere else, the suggested canonical value
stands. DESIGN.md already reflects all of these.

| Topic | Audit IDs | Decision |
|-------|-----------|----------|
| Component test setup | — | Playwright against a test-only `/__fixtures/<name>` page (only served with `ENABLE_FIXTURES=1`). No other test tooling. |
| Folder structure | §3 | `src/components/ui/<Name>/` for shared primitives, `src/components/sections/` for page sections, `layouts/` unchanged. |
| Ink tiers | T-C7, A1, A9 | Ink 100% · Ink Muted 70% · Ink Subtle 50% (floor for text). Inactive tabs use Ink Muted (owner decision, 2026-12-14): Ink Subtle fails AA for small text on screen-blended tiles at desktop. |
| Pure white | T-C4 | → Ink `#f8f8f8`. |
| Mobile canvas | T-C5 | **Keep** `#05060c` as `canvas-mobile`. |
| Greens | T-C6 | One `status-live` `#10b981`. |
| Status glow | T-S1 | **Drop the glow**: plain opacity pulse (no detector ignore for `dark-glow`). The pulse itself trips `pulsing-dot`, which is waived for localhost scans in `.impeccable/config.json` (2026-12-16). |
| Ambient palette | T-C9 | **Component config**, exempt from the tokens-only rule. |
| Page padding | T-P5 | 32px (`spacing.lg`) on all sides ⚠️ (was 40px left/right). |
| Switcher top margin | T-P1 | 32px. |
| Headline breakpoint | T-T3 | `sm` everywhere. |
| Timeline date alignment | C7 | **Centered** (as in Experiences today). |
| Motion | T-R6 | fast 150ms / base 300ms, ease-out; 800ms removed. |
| North Star | — | "The Night Desk". |

## 1. Accessibility (axe-core)

Scanned with `@axe-core/playwright`, tags `wcag2a wcag2aa wcag21a wcag21aa wcag22aa best-practice`.
These are **recorded, not failing**: `tests/e2e/a11y-baseline.json` holds them, and
`tests/e2e/a11y.spec.ts` fails only on violations not in that file. After fixing one, run
`npm run test:a11y:update` so it can't regress. Component fixtures pages work the same way, with
their own baseline in `tests/e2e/a11y-fixtures-baseline.json`.

**Status (2026-12-19):** A1–A15 are all fixed, and both baselines are empty. The rows below
describe the original findings.

| # | Rule | Impact | WCAG | Viewports | Element / file | Detail |
|---|------|--------|------|-----------|----------------|--------|
| A1 | `color-contrast` | serious | 1.4.3 (AA) | desktop | Inactive "Projects"/"Experiences" tab, `src/components/ProjectsAndExperiences.tsx:12-31` | `opacity-25` on `#f8f8f8` over `#0c0c0c` renders `#474747`: **2.1:1**, needs 3:1 for large text. |
| A2 | `link-name` | serious | 2.4.4, 4.1.2 (A) | both | Spotify icon link, `src/components/SpotifyRecentlyPlayed.tsx:10-18` | `<a>` contains only an icon, no accessible name. |
| A3 | `page-has-heading-one` | moderate | best practice | both | `src/app/page.tsx` | No `<h1>`. "Bernard" in `TitleBox.tsx:7` is a `<div>`; all section titles are `<div>`s. |
| A4 | `target-size` | serious | 2.5.8 (AA) | both | Carousel dots, `src/components/ArtCarousel.tsx:159-169` | Dots are 8×8px (`w-2 h-2`); minimum is 24×24 (or 24px spacing). |
| A15 | `scrollable-region-focusable` | serious | 2.1.1 (A) | both | Scroll areas of `src/components/ui/InfoCard/InfoCard.tsx` (`ScrollArea`: Description, Learning Diary) and `src/components/ui/ScrollShadow/ScrollShadow.tsx:63`, on their fixtures pages | A scroll area whose content overflows but holds nothing focusable is not focusable itself (no `tabindex`), so keyboard scrolling depends on the browser (Chromium adds its own stop). |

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

### Impeccable detect (baseline)

`npx impeccable detect src` → 0 findings, but it's a regex-only pass and undercounts. The
rendered page (`npx impeccable detect http://localhost:3100 --viewport …`) gives:

| Viewport | Finding | Maps to |
|----------|---------|---------|
| 1440 | `low-contrast` 2.1:1, inactive switcher tab | A1 |
| 1440 + 390 | `low-contrast` 2.0–2.1:1, InfoCard "Learning Diary" / "Technologies" tabs | A9 |
| 390 | `low-contrast` 2.0:1, inactive switcher tab on `#05060c` | A1 |
| 1440 + 390 | `dark-glow`: zero-offset `#10b981` glow on the status dot | T-S1 |

"`impeccable detect` clean" in the definition of done means **this URL scan at both
viewports** shows 0 findings (or only findings waived with a recorded reason).

---

## 2. Tokens

**Current state:** the only tokens are `--background` and `--foreground` in
`src/app/globals.css:3-6`, exposed to Tailwind as `bg-background` / `text-foreground`
(`@theme inline`, line 8). Everything else is a Tailwind default utility, an arbitrary
`[…]` value, or a hex in a `.tsx`/`.css` file. No Tailwind config file exists (Tailwind
v4, CSS-first).

**Suggested mechanism:** declare every DESIGN.md token in `@theme` in `globals.css`
(e.g. `--color-surface`, `--radius-tile`, `--spacing-gutter`, `--text-headline`) so they
become utilities (`bg-surface`, `rounded-tile`, `text-headline`), and replace arbitrary
values with them.

Each item lists **current → suggested canonical**. ✅ = no visual change expected.
⚠️ = a deliberate, visible change (it will need a snapshot update with a reason).

### 2.1 Color

| ID | Finding | Locations | Suggested canonical |
|----|---------|-----------|---------------------|
| T-C1 | `#131313` hard-coded as the tooltip background (×4) | `Links.tsx:23,36,49,65` (`bg-[#131313]`) | `bg-surface` (`--color-surface`) ✅ |
| T-C2 | `#131313` again as `rgba(19,19,19,α)` in inline `style` gradients (×5) | `ScrollShadow.tsx:74,83`; `MostUsedApps.tsx:129,137,145` | `--color-surface` with `color-mix()` or `bg-surface/50`; one shared edge-fade (see C6) ✅ |
| T-C3 | `.bento-component` background is a raw hex | `globals.css:40` | `var(--color-surface)` ✅ |
| T-C4 | Near-duplicate inks: `#f8f8f8` (`--foreground`) vs pure white (`text-white`, `text-white/70`, `bg-white`, `bg-white/40`, `bg-white/60`) | `ArtCarousel.tsx:145,153,165,205` | `ink` = `#f8f8f8` everywhere (`text-ink`, `bg-ink/…`) ⚠️ barely visible (#fff → #f8f8f8 on 4 controls) |
| T-C5 | Near-duplicate canvases: `#0c0c0c` vs `#05060c` (mobile only, under the bg photo) | `globals.css:4` vs `globals.css:23` | Either merge to `canvas` ⚠️ (visible only while the mobile photo loads) or keep as `canvas-mobile` ✅. **Decide.** |
| T-C6 | Near-duplicate greens: dot `bg-emerald-600` (#059669) vs glow `rgba(16,185,129)` (#10b981, emerald-500) | `CurrentActivity.tsx:14`; `globals.css:87,92` | One `status-live` = `#10b981` ⚠️ (dot gets slightly brighter) |
| T-C7 | Ink opacity used as a color scale with 8 different steps: 25, 45, 50, 55, 60, 70, 75, 100 | text/icons: `InfoCard.tsx:35,45,55,79`, `ProjectsAndExperiences.tsx:13-24`, `ExperienceView.tsx:13`, `ProjectView.tsx:12,31`, `ArtCarousel.tsx:100,111,145,153,205`, `Links.tsx:21,34,47,56`, `SpotifyRecentlyPlayed.tsx:16` | Three tiers: **ink** 100 · **ink-muted** 70 (absorbs 75, 70) · **ink-subtle** 50 (absorbs 60, 55, 50, **and 25 for text**: fixes A1/A9) ⚠️. 45 (`GradientBackground` layer) is decorative, so leave it. **Link icons** (`Links.tsx`, was 100 → hover 55): rest at ink-muted, hover to ink (owner decision 2026-12-14, keeps "hover never fades down"). |
| T-C8 | Modal scrim `bg-black/80` | `ArtCarousel.tsx:178` | `bg-scrim` (`--color-scrim: rgb(0 0 0 / .8)`) ✅ |
| T-C9 | Ambient blob palette: 20 hard-coded hexes, plus inline `style` objects | `GradientBackground.tsx:18-88,134-159` | **Decide:** exempt as component config (recommended: it's art direction data, not UI color) or promote to `--color-ambient-*` ✅ either way |
| T-S1 | Glow box-shadow is an Impeccable `dark-glow` anti-pattern | `globals.css:83-99` | **Decide:** keep the signature (add a detector ignore with a reason) or replace it with a plain opacity pulse ⚠️ |

### 2.2 Typography

| ID | Finding | Locations | Suggested canonical |
|----|---------|-----------|---------------------|
| T-T1 | `text-[1.5rem]` is `text-2xl` written as an arbitrary value | `BentoBox.tsx:15,25`; `ProjectsAndExperiences.tsx:11` | `text-title` (1.5rem) or the responsive headline token ✅ |
| T-T2 | `text-[2rem]` / `lg:text-[32px]`: 2rem is off Tailwind's scale (3xl = 1.875, 4xl = 2.25), so it's written as an arbitrary value in 3 places, 2 units | `BentoBox.tsx:15,25`; `ProjectsAndExperiences.tsx:11`; `TitleBox.tsx:12` (icon) | `--text-headline: 2rem` ✅ |
| T-T3 | Same 24→32px headline step at **different breakpoints**: `sm:` in BentoBox, `md:` in ProjectsAndExperiences | `BentoBox.tsx:15,25` vs `ProjectsAndExperiences.tsx:11` | One breakpoint. Suggest `sm` ⚠️ (switcher grows earlier on 640–767px screens; no change at 390/1440) |
| T-T4 | `font-semibold` (600) but only 500/700 are loaded, so it renders as a synthesized weight | `ProjectView.tsx:14` | `font-bold` (700) ⚠️ (only on the hidden "Under Construction" state) |
| T-T5 | `text-lg` (18px) is the only off-scale size | `ProjectView.tsx:14` | `text-subtitle` (20px) ⚠️ (hidden state) |
| T-T6 | Unused type classes `.title-md` (8rem), `.title-sm` (4rem); `.heading` (2rem bold) is applied in `BentoBox.tsx:22` but always overridden by the inner title div | `globals.css:61-74` | Delete all three ✅ |
| T-T7 | Icon sizes are ad hoc: `text-4xl md:text-5xl` (×5), `text-2xl` (Spotify), FA `size="lg"` (carousel ×3), `text-sm lg:text-[32px]` (star) | `Links.tsx`, `Misc.tsx:21`, `SpotifyRecentlyPlayed.tsx:16`, `ArtCarousel.tsx:148,156,208`, `TitleBox.tsx:12` | Icon tokens: `icon-lg` 36→48px (social, maple), `icon-md` 24px (Spotify), `icon-sm` = FA lg (~20px); keep the star as `icon-sm` → `icon-headline` 32px ✅ |
| T-T8 | Dead/invalid classes: `white` (not a utility) | `Misc.tsx:21`, `TitleBox.tsx:12` | Delete ✅ |

### 2.3 Spacing & sizing

| ID | Finding | Locations | Suggested canonical |
|----|---------|-----------|---------------------|
| T-P1 | `mt-[30px]`: off the 4px grid | `ProjectsAndExperiences.tsx:11` | `lg` 32px ⚠️ (2px shift) or `md` 24px ⚠️. Suggest 32. |
| T-P2 | `gap-[48px]` is `gap-12` written as an arbitrary value | `ProjectsAndExperiences.tsx:11` | `xl` (48px) ✅ |
| T-P3 | Gutter `gap-6` (24px) appears 17× with no name; the same 24px is hard-coded in JS (`offsetWidth + 24`) and in tile `padding: 24px` and `top-6 right-6` | `MostUsedApps.tsx:42`; `globals.css:39`; `CurrentActivity.tsx:14`, `SpotifyRecentlyPlayed.tsx:16`, `TitleBox.tsx:7,12` | `--spacing-gutter: 24px` (= `md`), read from CSS in the marquee ✅ |
| T-P4 | Carousel dot gap `gap-1.5` (6px) is off-scale | `ArtCarousel.tsx:158` | `xs` 8px ⚠️ (do it together with the A4 target-size fix) |
| T-P5 | Page padding `px-10` (40px) is off the proposed scale; `py-8` (32px) is on it | `page.tsx:6` | **Decide:** add 40px as a layout token (`page-x`) ✅ or use `lg` 32px ⚠️ |
| T-P6 | Magic sizes: `h-[169px]` (marquee tile), `max-h-[400px]` (InfoCard), `max-h-[450px]` + `min-h-[400px]` (switcher), `max-h-[600px]` (CurrentActivity), `min-h-[200px]` (art states), `max-w-[450px]/[1000px]/[1500px]`, `w-[430px]` | `MostUsedApps.tsx:118`, `InfoCard.tsx:65`, `ProjectsAndExperiences.tsx:10,34`, `CurrentActivity.tsx:6`, `ArtCarousel.tsx:98,109`, `page.tsx:7`, `MainRight.tsx:10` | Layout tokens for container widths (`--container-sm: 450px`, `--container-lg: 1000px`, `--container-2xl: 1500px`, `--column-aside: 430px`). Fix `h-[169px]` to compute from tokens (title + gap + icon + padding). Leave the scroll caps as component props ✅ |
| T-P7 | Vertical list spacing in timelines: `mb-8` with a last-child check in JS, instead of `gap` | `ExperienceView.tsx:11`, `ProjectView.tsx:29` | `flex flex-col gap-lg` (32px) ✅ |

### 2.4 Radius & shadow

| ID | Finding | Locations | Suggested canonical |
|----|---------|-----------|---------------------|
| T-R1 | Tile radius 30px is defined in 2 CSS rules and 6 arbitrary utilities | `globals.css:37,46`; `MainLeft.tsx:12,17`; `MainRight.tsx:10`; `ProjectsAndExperiences.tsx:10`; `ScrollShadow.tsx:70,79` | `--radius-tile: 30px` → `rounded-tile` ✅ |
| T-R2 | Media radius `rounded-[10px]` ×3 | `ArtCarousel.tsx:126`, `InfoCard.tsx:25`, `SpotifyRecentlyPlayed.tsx:25` | `--radius-media: 10px` → `rounded-media` ✅ |
| T-R3 | `rounded-[5px]` (marquee clip) vs `rounded` (4px, tooltips): near-duplicates | `MostUsedApps.tsx:121` vs `Links.tsx` | `rounded-sm` 4px ✅ (invisible: the clip sits flush with the tile) |
| T-R4 | `rounded-[30px]` on `ProjectsAndExperiences` root, which has no background: does nothing | `ProjectsAndExperiences.tsx:10` | Delete ✅ |
| T-R5 | Only shadow is the glow (T-S1). No elevation shadows anywhere, which is consistent. | — | Document "no shadows" (done in DESIGN.md) ✅ |
| T-R6 | Motion durations: 100, 200, 300, 800ms, and easings in / out / in-out, mixed for the same interaction (tab hover is 200ms in InfoCard, 800ms in the switcher) | `InfoCard.tsx:36`, `ProjectsAndExperiences.tsx:13,23`, `Links.tsx`, `ScrollShadow.tsx`, `SpotifyRecentlyPlayed.tsx:16` | `--duration-fast: 150ms` (hover/opacity; absorbs 100, 200), `--duration-base: 300ms` (fades, tooltips), drop 800 ⚠️; `--ease-out` default. All motion respects `prefers-reduced-motion` (A14). |

### 2.5 Misc code hygiene (styling-related)

| ID | Finding | Location | Fix |
|----|---------|----------|-----|
| H1 | `BentoBox` concatenates `${className}` without a default, so tiles render `class="… undefined"` | `BentoBox.tsx:13,22` | Default `className = ""` or use a `cn()` helper ✅ |
| H2 | `overflow-y-none` is not a valid utility (no-op) | `ProjectsAndExperiences.tsx:10` | Delete ✅ |
| H3 | `border-none` on elements that have no border (×6) | `globals.css:34,44`; `MainLeft.tsx:9`; `MostUsedApps.tsx:121`; `ProjectsAndExperiences.tsx:10` | Delete ✅ |
| H4 | The "Experiences" button carries both `opacity-25` and the conditional `opacity-100`, so the visible state depends on CSS source order | `ProjectsAndExperiences.tsx:13` | Fixed by the Tabs extraction (C1) ✅ |
| H5 | ArtCarousel styles BentoBox's private inner `div` with `lg:[&>div:last-child]:…` | `ArtCarousel.tsx:122` | Give BentoBox a `bodyClassName` prop (or a `fill` variant) ✅ |

---

## 3. Components

Folder today: `src/components/` (flat, 15 files) + `src/components/layouts/` (2).
**No tests of any kind** exist (no Vitest/Jest, Testing Library, Storybook, or `*.test.*` files).

Truly shared (used more than once, or meant to be): `BentoBox` (9 consumers),
`ScrollShadow` (3), `InfoCard` (2), `GradientBackground` (1, configurable). Everything
else is a page section used once.

| ID | Finding | Locations | Suggested action |
|----|---------|-----------|------------------|
| C1 | **Tab switcher duplicated**, with different sizes, durations (200 vs 800ms), and the class-order bug (H4); no tab semantics (A8) or focus style (A7); inactive state fails contrast (A1, A9) | `InfoCard.tsx:32-63`, `ProjectsAndExperiences.tsx:11-32` | **Extract `Tabs`** (`role=tablist`, arrow-key nav, `size: "sm" \| "lg"`, `aria-selected`), inactive = ink-muted (was ink-subtle; changed 2026-12-14 by owner decision, because Ink Subtle fails AA on screen-blended tiles at desktop) |
| C2 | **Tooltip duplicated ×4** (same 140-char class string) | `Links.tsx:23,36,49,65` | **Extract `Tooltip`**: shows on hover **and** focus-visible (A11) |
| C3 | **Icon link duplicated** ×4 in Links + Spotify, all with `target="blank"` (A12), no `rel`, and names only via tooltip (A2) | `Links.tsx:14-52`, `SpotifyRecentlyPlayed.tsx:10-18` | **Extract `IconLink`** (`href`, `icon`, `label` → `aria-label` + Tooltip, `external` → `_blank` + `rel`) |
| C4 | **Copy-to-clipboard "button"**: the handler is on the SVG, not the button (A10); the success toast reuses the tooltip | `Links.tsx:53-68` | **Extract `CopyButton`** (or an `IconButton` variant) built on C2/C8 |
| C5 | **TitleBox reimplements BentoBox** using the raw `bento-component` class | `TitleBox.tsx:6` | Merge: use `BentoBox` (`as="header"`, title as `<h1>`, which fixes A3) |
| C6 | **BentoBox has two near-identical branches** (with/without children) duplicating the title markup; the title is a `<div>`, not a heading | `BentoBox.tsx:11-29` | Refactor into one tree: `title` renders as `<h2>` (configurable `titleAs`), a `variant="label"` for title-only tiles, plus H1/H5 |
| C7 | **Timeline list duplicated**: ExperienceView and ProjectView map data → date label → InfoCard identically, but the date is centered in one and left-aligned in the other | `ExperienceView.tsx`, `ProjectView.tsx:24-45` | **Extract `Timeline`** (items + `meta` label); pick one date alignment ⚠️ **Decide: centered or left** |
| C8 | **Icon button class string duplicated ×3** (prev/next/close) | `ArtCarousel.tsx:142-157,202-209` | **Extract `IconButton`** (`label` required, focus ring, ink-muted → ink) |
| C9 | **Edge-fade gradient duplicated**: ScrollShadow (vertical) and MostUsedApps (horizontal) | `ScrollShadow.tsx:68-85`, `MostUsedApps.tsx:126-147` | **Extract `EdgeFade`** (`side`, `visible`), used by both |
| C10 | **Lightbox inline in ArtCarousel**: no dialog semantics or focus management (A6) | `ArtCarousel.tsx:176-212` | **Extract `Lightbox`** (native `<dialog>` or `role=dialog` + focus trap/restore) |
| C11 | **Empty/loading states duplicated**: ArtCarousel loading + empty (identical BentoBox blocks), ProjectView "Under Construction" | `ArtCarousel.tsx:94-114`, `ProjectView.tsx:10-22` | **Extract `EmptyState`** (`icon?`, `title`, `message`) |
| C12 | Live status dot is a one-off | `CurrentActivity.tsx:14` | Keep as is; fold into the T-S1 decision. No extraction. |
| C13 | Pagination dots inline, 8px targets (A4) | `ArtCarousel.tsx:158-170` | Part of the carousel a11y fix; extract `Dots` only if reused. No extraction now. |

**Suggested folder structure** (decision for the Component contract):
`src/components/ui/<Name>/{<Name>.tsx, index.ts, <Name>.spec.tsx}` for shared primitives
(BentoBox, ScrollShadow, InfoCard, Tabs, Tooltip, IconLink, IconButton, EdgeFade, Lightbox,
EmptyState, Timeline). Page sections (Bio, Links, ArtCarousel…) move to
`src/components/sections/`. `layouts/` stays.

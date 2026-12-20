---
name: Bernard Liu — Portfolio
description: A dark, single-screen bento portfolio where soft grained tiles float over a slow, glowing color field.
colors:
  canvas: "#0c0c0c"
  canvas-mobile: "#05060c"
  surface: "#131313"
  ink: "#f8f8f8"
  ink-muted: "rgba(248, 248, 248, 0.7)"
  ink-subtle: "rgba(248, 248, 248, 0.5)"
  scrim: "rgba(0, 0, 0, 0.8)"
  status-live: "#10b981"
typography:
  display:
    fontFamily: "Satoshi, system-ui, arial, sans-serif"
    fontSize: "4.5rem"
    fontWeight: 700
    lineHeight: 1
  headline:
    fontFamily: "Satoshi, system-ui, arial, sans-serif"
    fontSize: "2rem"
    fontWeight: 700
    lineHeight: 1.5
  title:
    fontFamily: "Satoshi, system-ui, arial, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1.333
  subtitle:
    fontFamily: "Satoshi, system-ui, arial, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 500
    lineHeight: 1.4
  body:
    fontFamily: "Satoshi, system-ui, arial, sans-serif"
    fontSize: "1rem"
    fontWeight: 500
    lineHeight: 1.5
  label:
    fontFamily: "Satoshi, system-ui, arial, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.43
rounded:
  sm: "4px"
  media: "10px"
  tile: "30px"
  full: "9999px"
spacing:
  2xs: "4px"
  xs: "8px"
  sm: "16px"
  md: "24px"
  lg: "32px"
  xl: "48px"
  2xl: "64px"
components:
  bento-tile:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.tile}"
    padding: "{spacing.md}"
  tooltip:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "4px 8px"
  tab-sm:
    textColor: "{colors.ink-muted}"
    typography: "{typography.label}"
  tab-sm-active:
    textColor: "{colors.ink}"
  # Headline size and line-height, at weight 500 (components can't override fontWeight here).
  tab-lg:
    textColor: "{colors.ink-muted}"
    typography: "{typography.headline}"
  tab-lg-active:
    textColor: "{colors.ink}"
  icon-link:
    textColor: "{colors.ink-muted}"
  icon-link-hover:
    textColor: "{colors.ink}"
  icon-button:
    textColor: "{colors.ink-muted}"
    rounded: "{rounded.full}"
    size: "24px"
  icon-button-hover:
    textColor: "{colors.ink}"
  icon-button-disabled:
    textColor: "{colors.ink-subtle}"
  # icon-lg, 36px below md; the hit area fits the icon.
  icon-button-lg:
    textColor: "{colors.ink-muted}"
    size: "48px"
  media-thumb:
    rounded: "{rounded.media}"
    size: "48px"
---

# Design System: Bernard Liu — Portfolio

## Overview

**Creative North Star: "The Night Desk"**

The site is one screen of bento tiles: small, self-contained rooms that each hold
one thing (a bio, a song, a piece of art, a role). The tiles are near-black,
softly grained and generously rounded. They sit over a slow, blurred field of
saturated color that drifts behind everything on desktop and becomes a static
photograph on mobile. Color belongs to the background and the content (artwork,
album covers, app icons). The interface itself stays monochrome.

Mode: **Experience** (a portfolio: the content leads and the chrome recedes).
Personality comes from texture (grain, blend mode, the ambient field), big
confident type, and small, quiet motion (the marquee, the live-status pulse),
not from UI color or glow.

**Key Characteristics:**
- Monochrome UI: one ink color at three opacity tiers, on one surface color.
- Every content block is a bento tile with a 30px radius and 24px padding.
- One font family (Satoshi), in two weights (500, 700) plus a 500 italic.
- Depth comes from tonal layering and `mix-blend-mode: screen`, never shadows or glows.
- One 24px gutter between all tiles and stacks.

## Colors

A near-black, monochrome interface. The only saturated color is the ambient
background and the content itself.

Every color below is declared as `--color-<name>` in the `@theme` block of
`src/app/globals.css`, so each is a Tailwind utility (`bg-surface`,
`text-ink-muted`, `bg-scrim`, `bg-status-live`, `from-surface/50`, …). Plain CSS
in `globals.css` uses the variables directly (`var(--color-surface)`).

### Neutral
- **Canvas** (#0c0c0c): page background behind everything.
- **Canvas Mobile** (#05060c): fallback color behind the mobile background photo, below 768px only. Intentionally separate from Canvas: it matches the photo's darkest tone.
- **Surface** (#131313): bento tile fill (rendered with `mix-blend-mode: screen` and a 30% grain overlay, so it reads lighter than its hex), tooltip fill, and the base of every edge fade.
- **Ink** (#f8f8f8): all text and icons, including carousel controls and dots. Never pure white.
- **Ink Muted** (Ink at 70%): secondary text, inactive tabs, resting icon buttons and icon links, technology lists. 9.1:1 on Canvas.
- **Ink Subtle** (Ink at 50%): metadata (dates), resting decorative icons, disabled icon buttons, inactive carousel dots. 5.1:1 on flat Canvas or flat Surface. On a tile it is lower: the tile's `mix-blend-mode: screen` lets the ambient field lighten the backdrop, and `impeccable detect` measured 3.8–4.1:1 for 14px Ink Subtle text on a tile at 1440×900 (and 4.4:1 at 390×844, over the mobile photo), below AA's 4.5:1 for small text. **Decision (2026-12-14):** inactive tabs use Ink Muted, not Ink Subtle; Ink Subtle stays at 50%. Don't use Ink Subtle for small text on a tile.
- **Scrim** (black at 80%): behind the art lightbox.

### Status
- **Status Live** (#10b981): the "Currently…" dot. It pulses in opacity only, with no glow.

### Ambient field (component configuration)
The desktop `GradientBackground` animates 5 blurred blobs through about 20 saturated
hues at 45% opacity, blurred 90px. That palette is **art-direction configuration owned
by the component** (its `blobs` prop and `defaultBlobs`), not UI color. It is the one
documented exemption from the tokens-only rule. It must never be reused for UI elements.

### Named Rules
**The Content Carries Color Rule.** The UI never introduces a hue of its own. Emphasis comes from ink tier, weight or size.

**The 50% Floor Rule.** No text below Ink Subtle (50%). The old 25% inactive state failed AA (2.1:1).

**The Three Tiers Rule.** Text and icon opacity is Ink, Ink Muted or Ink Subtle: no `opacity-25/45/55/60/75`. Hover moves up one tier (or to Ink); it never fades content down.

## Typography

**Font:** Satoshi (local `woff2`: Medium 500, Medium Italic 500, Bold 700), with `system-ui, arial` fallbacks, exposed as `--font-satoshi`. A geometric grotesk that is friendly at body size and confident at display size. Only 500 and 700 exist, so `font-normal` (400) and `font-semibold` (600) are banned: they render a substituted or synthesized weight.

Every level and icon size below is declared as `--text-<name>` (with its `--text-<name>--line-height`) in the `@theme` block of `src/app/globals.css`, so each is a Tailwind utility that sets size and line-height together (`text-display`, `text-headline`, `text-title`, `text-subtitle`, `text-body`, `text-label`, `text-icon-lg`, `text-icon-headline`, `text-icon-md`, `text-icon-sm`). Responsive levels carry their own breakpoint: `@theme` holds the large-screen value and the `@layer base` block below it steps the variable down (`max-sm`, `max-md`, `max-lg`), so call sites never add `sm:`/`md:`/`lg:` size variants. Icons (FontAwesome SVGs, `1em` tall) are sized with these utilities, not FontAwesome's `size` prop.

### Hierarchy
- **Display** (700, 4.5rem / 72px at `lg`, 3.75rem / 60px below; line-height 1): the name in the title tile, the page's single `<h1>`.
- **Headline** (700, 2rem / 32px from `sm` up, 1.5rem / 24px below `sm`): tile titles (`<h2>`), and the Experiences/Projects tabs at 500. One breakpoint (`sm`) for this step everywhere.
- **Title** (700, 1.5rem / 24px): card titles (role, song).
- **Subtitle** (500, or 700 for the empty-state title; 1.25rem / 20px): technology group headings, the empty-state title.
- **Body** (500, 1rem / 16px, line-height 1.5): paragraphs and lists. Italic 500 for subtitles (company, technologies).
- **Label** (500 or 700, 0.875rem / 14px): dates (700, Ink Subtle), small tabs, tooltips.

Scale: 14 · 16 · 20 · 24 · 32 · 72 (a gentle ratio of about 1.25 up to 32, then a jump to display). No other sizes.

### Icon sizes
- **icon-lg** (36px, 48px from `md`): social links and the copy-email button, the maple leaf, the empty-state icon.
- **icon-headline** (32px at `lg`, 14px below): the title-tile star.
- **icon-md** (24px): Spotify mark.
- **icon-sm** (20px): carousel prev/next/close.

## Layout

The spacing scale (`2xs` to `2xl`, see the frontmatter) is declared as `--spacing-<name>` in the `@theme` block of `src/app/globals.css`, so each step is a Tailwind utility (`gap-md`, `p-lg`, `mt-xs`, `top-md`, …). Plain CSS uses the variables directly (`var(--spacing-md)`).

The layout widths below are tokens in the same namespace (`--spacing-container-sm`, `--spacing-column-aside`, …), used as `max-w-container-lg` and `w-column-aside`. Tailwind resolves sizing utilities from the spacing scale before its own container scale, so `max-w-md` or `w-lg` means 24px or 32px here, not Tailwind's 28rem or 32rem. Add a named layout token when you need a wider size.

- **Container:** single column with `max-width: 450px` below `lg`; `90%` up to `1000px` at `lg`; `1500px` at `2xl`, where the layout splits into a 430px right column and a left column (title + two scroll columns) that takes the rest. The page is `h-screen` at `2xl` with independent scroll regions; below that it scrolls as a whole. These widths are layout tokens (`container-sm` 450, `container-lg` 1000, `container-2xl` 1500, `column-aside` 430).
- **Image limits:** the same namespace holds the viewport-based limits for artwork: `artwork-height` (45vh) in its tile, `lightbox-width` (90vw) and `lightbox-height` (90vh) in the Lightbox.
- **Gutter:** 24px (`spacing.md`) between every tile, stack and column, and JS that depends on it measures the layout instead of repeating the number (marquee loop width).
- **Page padding:** 32px (`spacing.lg`) on all sides.
- **Tile padding:** 24px (`spacing.md`) on all sides. Corner ornaments (star, status dot, Spotify mark) sit 24px from the top-right corner.
- **Vertical lists inside a scroll column** (timelines): 32px (`spacing.lg`) between entries, via `gap`, never per-item margins.
- **Breakpoints:** Tailwind defaults (`sm` 640, `md` 768, `lg` 1024, `2xl` 1536). Mobile background swap below `md` (`max-width: 767px`).
- **Scroll regions:** hidden scrollbars (`.scrollbar-hide`) with Edge Fades to show there's more content.

## Elevation & Depth

Flat, with tonal layering. No `box-shadow` anywhere, for elevation or glow.

- **Tile material:** Surface fill + `mix-blend-mode: screen` (so the ambient field glows through) + an SVG fractal-noise grain at 30% opacity in `::before`.
- **Edge fades:** a gradient from Surface at 50% to transparent: 64px tall on scroll regions, 32px wide on the marquee. The marquee also gets a 15% Surface wash.
- **Scrim:** behind the art lightbox.

**Shadow Vocabulary:** none.

**The No Lift Rule.** Tiles never cast shadows. Separation comes from the gutter and the blend mode.

**The No Glow Rule.** No colored halos. Status is shown by an opacity pulse (Status Live at 100% → 40%, 3s, ease-in-out), switched off under `prefers-reduced-motion`.

## Shapes

Every radius is declared as `--radius-<name>` in the `@theme` block of `src/app/globals.css`, so each is a Tailwind utility (`rounded-tile`, `rounded-media`, `rounded-sm`, `rounded-full`, `rounded-t-tile`, …). Plain CSS uses the variables directly (`var(--radius-tile)`).

- **Tile** (30px): every bento tile, and every scroll column that clips tiles (so fades and clipping match the tile corners).
- **Media** (10px): thumbnails, album art, the artwork frame.
- **Small** (4px): tooltips, the marquee clip.
- **Full:** status dot, carousel dots, icon buttons (seen in their focus ring).

No borders anywhere.

## Components

Shared primitives live in `src/components/ui/<Name>/`; page sections in `src/components/sections/`; page layouts in `src/components/layouts/`. See Component rules for the contract. The inventory is:

**Bento Tile** (`BentoBox`): the base container. Surface material, tile radius, 24px padding, flex column. Optional `title` renders a Headline `<h2>` (`titleAs` to change the level, never the look) above the body (Body, 500). `fill` stretches the body, as a flex column, to the height left under the title (the Art tile). `variant="label"` centers a lone title and takes no body ("Vancouver", "Fullstack Developer"). `className` lays out the tile itself (size, title-to-body gap, how its title and body align in it, as in the Title Tile and the Art tile's loading and empty states, and whether its text wraps: `whitespace-nowrap` keeps "Fullstack Developer" on one line), never its internals. It's never interactive, so it has no hover or focus state.

**Title Tile** (section `TitleBox`): a Bento Tile with the Display `<h1>`, the only one on the page, centered below `lg` and bottom-left from `lg` up, and the star top-right. The `<h1>` goes in the tile's body, not its `title`, which is always Headline.

**Info Card** (`InfoCard`): a Bento Tile with a 48px media thumbnail, Title + italic subtitle, `sm` Tabs (Description / Learning Diary / Technologies) and a `panel` Scroll Shadow per view.

**Tabs** (`Tabs`): `role="tablist"` (required `label`) above the active tab's panel, one Tab stop, switched with the arrow keys, Home and End. Sizes `sm` (Label, 16px between tabs, 28px touch target) for views inside a tile and `lg` (Headline size, centered, 48px between tabs) for a page section, both at weight 500 and 24px above the panel. Inactive = Ink Muted, hover and active = Ink, 150ms ease-out. Visible focus ring. Panels mount when opened, so each one opens scrolled to the top.

**Timeline** (`Timeline`): an ordered list of `items`, each a centered Label `date` (700, Ink Subtle, shown as written) 16px above its Info Card, with 32px between entries. Both the Experiences and Projects tabs use it.

**Icon Link** (`IconLink`): a link shown as a lone `icon`, Ink Muted at rest and Ink on hover (150ms), with a required `label` (its accessible name and its Tooltip text). Sizes `lg` (icon-lg, default) for a row of links that is its tile's content and `md` (icon-md) for a link in a tile's corner. `external` links open in a new tab with `rel="noopener noreferrer"`. Visible focus ring that fits the icon. The section places it, and keeps a corner link's `label` short enough ("Spotify") for its Tooltip to stay centered on it.

**Icon Button** (`IconButton`): a button shown as a lone `icon`, Ink Muted at rest and Ink on hover, with a required `label` (its accessible name). Sizes `sm` (icon-sm in a round 24px hit area, default) for a tile's controls and `lg` (icon-lg in a hit area that fits it, like an Icon Link) for a row of Icon Links. `disabled` = Ink Subtle, no hover. Visible focus ring, shaped like the hit area. It takes the native button props but no `className`: wrap it to position it.

**Copy Button** (`CopyButton`): an `lg` Icon Button with a Tooltip, in a row of Icon Links, that copies `value`. Its `label` is its accessible name and its Tooltip text. For 2s after a copy, the Tooltip says "Copied to clipboard!" and stays open without hover or focus, so touch devices show it too; it keeps that text while it fades out. A polite live region announces every copy, and is the only thing that does: the button takes no ARIA from its Tooltip. If the browser refuses the copy or has no clipboard, nothing changes.

**Tooltip** (`Tooltip`): Surface fill, Label text (500), small radius, 4px 8px padding, 8px above its trigger and centered on it. Where that would cut it off at the side of a container that clips, or of the screen, it moves over just enough to fit. Shows on hover **and** keyboard focus; fades over 300ms. `children` renders the trigger and spreads the ARIA props it is given. `purpose="label"` (default) makes the text the trigger's accessible name; `purpose="description"` adds it to a trigger that has its own name. `open` keeps it showing without hover or focus, for text that reports what the trigger just did.

**Edge Fade** (`EdgeFade`): a Surface 50% → transparent gradient on one `side` (`top | bottom | left | right`) of a `relative` container, rendered after the content it covers. Sizes `lg` (64px, default) for scroll regions and `sm` (32px) for the marquee. `corners="tile"` rounds it where the container has tile corners, as in a scroll column; the default is `square`. `visible` (default `true`) fades it in and out over 300ms. Decorative: it never takes the pointer.

**Scroll Shadow** (`ScrollShadow`): a scroll container that shows top and bottom Edge Fades when there is overflow in that direction. `fadeSize` is the Edge Fade size. While it overflows and holds nothing focusable, it is a keyboard stop itself. `variant="column"` (default) is for a column of tiles: it fills its container and has tile corners, with the focus ring drawn inside its edge (`focus-ring-inset`), because the columns it fills clip. As a stop it is a `region` named by the required `label`; otherwise it has no role, so a column that is only layout adds no landmark. `variant="panel"` is for text inside a tile (the Info Card's views): as tall as its content up to 400px, with square corners, a hidden scrollbar, and the focus ring drawn outside its edge, clear of the fades. It takes no `label`, role or name, because what it sits in, like a tab panel, is already named.

**Lightbox** (`Lightbox`): one enlarged image in a native modal `<dialog>` over the Scrim, centered, at most 90% of the screen each way (`lightbox-width`, `lightbox-height`). `alt` names both the image and the dialog. Its Close Icon Button sits 8px from the image's top-right corner and takes the focus on open. Tab and Shift+Tab stay on it. Escape, a scrim click (pressed and released on the scrim) and Close all close it and return the focus to the opener, passed as `openerRef`. Keep it rendered and toggle `open`; unmounting it loses the focus. A blurred copy of the image holds its place until it has loaded and fades in (300ms).

**Empty State** (`EmptyState`): a centered Subtitle `title` (700) over a Body `message`, both Ink Muted, 16px apart, for loading, empty and under-construction content. Not Ink Subtle: the message measured 3.9:1 at 50% on the Art tile at 1440×900 (6:1 at 70%). An optional `icon`, a decorative emoji at icon-lg and Ink Subtle (as 50% opacity, since emoji ignore `color`), sits above them. The section places it: in a tile, at least 200px tall so it doesn't collapse (the Art tile), or straight on the page with 64px above and below.

**Art Carousel** (section): a framed artwork (media radius, at most `artwork-height` below `lg`), itself a button ("Enlarge …", visible focus ring) that opens the Lightbox, Icon Button prev/next (desktop), dot pagination (8px dots, Ink / Ink Subtle, each centered in a 24px hit area, with 8px between hit areas), and swipe on touch. Each artwork has alt text that says what it shows.

**Marquee** (section `MostUsedApps`): an endless row of 48px app icons with left/right Edge Fades. The row runs edge to edge and sizes the tile (title, gutter, icons, padding), with no fixed height. It slows from 60 to 20px/s on hover and stops under reduced motion, also when the setting changes while it runs. Each icon's alt text is the app's name. The duplicate set is `aria-hidden`.

**Live Dot:** a 12px Status Live dot at the tile's top-right, with an opacity-only pulse (100% → 40%, 3s) that stops under reduced motion.

**Ambient Background** (`GradientBackground`): the desktop-only animated blob field, `aria-hidden`, palette as component config (see Colors). Each instance on a page keeps its own motion and colors. Under reduced motion it is static, at the animation's first frame.

### Motion

The durations are declared as `--transition-duration-<name>` in the `@theme` block of `src/app/globals.css`. Tailwind's default transition is set to fast and ease-out, so a bare `transition-colors` or `transition-opacity` is already right for hovers and tabs; add `duration-base` for fades. The Live Dot's pulse is `animate-pulse-live`, always used behind `motion-safe:`.

- **fast** (150ms, ease-out): hover and opacity changes, tabs.
- **base** (300ms, ease-out): fades of tooltips, edge fades and lightbox images.
- Nothing longer for UI feedback. Ambient loops (blobs, marquee, pulse) are exempt but must stop under `prefers-reduced-motion`.

## Component rules

These rules are binding for any change under `src/`. They also define "done" for UI work (see CLAUDE.md).

1. **Tokens only.** No hard-coded colors, spacing, font sizes, radii or shadows in components. Use the tokens above through their Tailwind theme utilities (`bg-surface`, `text-ink-subtle`, `rounded-tile`, `gap-md`, `text-headline`, …). Arbitrary values (`[...]`), raw hex/rgb, `white`/`black`, inline `style` colors and off-tier opacities are violations. The only exemption is the ambient palette inside `GradientBackground`. If a value you need doesn't exist, add the token to DESIGN.md and `globals.css` first, in the same PR, and explain why.
2. **Reuse first.** Before creating a component, check `src/components/ui/` and the Components section above. Extend an existing component with a variant or prop before you duplicate it. Two near-identical blocks of markup are a bug.
3. **Component contract.** One component per folder in `src/components/ui/<Name>/`:
   - `<Name>.tsx`: the component, with a typed, exported props interface. Variants are a union-typed prop (`size: "sm" | "lg"`), not boolean soup or `className` overrides of internals.
   - `index.ts`: the public export.
   - `<Name>.fixtures.tsx`: every variant and state, rendered for the component test page (see rule 4).
   - `<Name>.spec.ts`: its tests.
   - A short doc comment on the props interface listing variants and when to use each.
   - No page-specific logic or content: data comes in through props. Fetching, copy and page wiring belong in `src/components/sections/`.
4. **Testable by default.** The project's component test setup is **Playwright against a test-only fixtures page** (`/__fixtures/<name>`). It renders a component's `<Name>.fixtures.tsx` and returns 404 unless the server was started with `ENABLE_FIXTURES=1`, which the Playwright config sets. To add one: wrap each variant/state in `<Fixture id="…" label="…">` (`src/fixtures/Fixture.tsx`), register the file in `src/fixtures/registry.ts`, and use the `openFixture` and `fixture` helpers from `tests/e2e/helpers.ts` (import as `@e2e/helpers`) and `expectFixtureHasNoNewAxeViolations` from `tests/e2e/axe-ratchet.ts` in the spec, tagging the axe test with `AXE`. Export the fixture ids from `<Name>.fixtures.tsx` so the spec reuses them. Component screenshots are stored next to the spec in `__screenshots__/`. Every shared component's `<Name>.spec.ts` covers:
   - **Rendering:** each variant renders with the expected content and role.
   - **Interaction states:** hover, keyboard focus (visible focus ring), active/selected, disabled where applicable, and the component's behavior (tabs switch, tooltip shows on focus, lightbox traps and restores focus, …).
   - **Accessibility basics:** correct roles and accessible names (`getByRole(..., { name })`), keyboard operability with no mouse, and an axe scan of the fixture with zero violations. Failures that predate the rule are recorded in `tests/e2e/a11y-fixtures-baseline.json`, which may only shrink: new components and variants start with none, and a fix removes its entries with `npm run test:a11y:update`.
   - **Visual:** `toHaveScreenshot` of each variant and state at both projects (mobile 390, desktop 1440).
5. **Accessible.** Semantic HTML first (`<button>`, `<a>`, `<h1>`–`<h3>`, `<dialog>`, lists), ARIA only to fill gaps. Every interactive element has an accessible name and a visible `:focus-visible` ring (2px Ink outline, 2px offset), drawn by the `focus-ring` utility in `src/app/globals.css`: add that class instead of repeating the outline. An element without it falls back to the same ring, from the base layer. A region that fills a container that clips uses `focus-ring-inset` (-2px offset), or the ring would be cut off. Text contrast meets WCAG AA using the tokens: Ink Subtle is the floor. Touch targets are at least 24×24px. All motion respects `prefers-reduced-motion`.
6. **New patterns.** If no existing component fits, build one with `/impeccable` using these tokens, add it to `src/components/ui/<Name>/` with fixtures and tests per rules 3–4, then update this file with `/impeccable document` (merge mode) so the Components section and tokens match the code.

## Do's and Don'ts

### Do:
- **Do** build every content block as a Bento Tile (30px radius, 24px padding, Surface material).
- **Do** separate tiles with the 24px gutter, and nothing else.
- **Do** express hierarchy with Satoshi weight (500/700), size from the scale, and the three ink tiers.
- **Do** use the 10px media radius for any image inside a tile.
- **Do** keep scroll regions scrollbar-free with Edge Fades.
- **Do** give every interactive element a label and a visible focus ring.

### Don't:
- **Don't** add a UI accent color. Color comes from content and the ambient field.
- **Don't** set text below Ink Subtle (50%).
- **Don't** add drop shadows, glows or borders.
- **Don't** use font weights other than 500 and 700.
- **Don't** hard-code `#131313`, `white`, `black/80` or arbitrary `[..px]` values in components. Use the tokens.
- **Don't** use transitions longer than 300ms for UI feedback.

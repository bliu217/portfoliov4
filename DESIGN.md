---
name: Bernard Liu — Portfolio
description: A dark, single-screen bento portfolio where soft grained tiles float over a slow, glowing color field.
colors:
  canvas: "#0c0c0c"
  canvas-mobile: "#05060c"
  surface: "#131313"
  surface-overlay: "#1f1f1f"
  surface-raised: "#2c2c2c"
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
  modal-panel:
    backgroundColor: "{colors.surface-overlay}"
    textColor: "{colors.ink}"
    rounded: "{rounded.tile}"
    padding: "{spacing.md}"
    width: "928px"
  layer-panel:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.ink}"
    rounded: "{rounded.tile}"
    padding: "{spacing.sm} {spacing.md}"
  # The title row; the open body is Ink Muted under it, with the same side padding.
  disclosure:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.ink}"
    rounded: "{rounded.tile}"
    padding: "{spacing.sm} {spacing.md}"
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
- Monochrome UI: one ink color at three opacity tiers, on near-black surfaces.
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
- **Surface Overlay** (#1f1f1f): a Modal's panel. Flat, with no blend mode or grain, because it sits on the Scrim rather than the ambient field; it matches how light a Surface tile looks there.
- **Surface Raised** (#2c2c2c): a Layer's panels and Disclosures, one step up from Surface Overlay. Only inside a Modal.
- **Ink** (#f8f8f8): all text and icons, including carousel controls and dots. Never pure white.
- **Ink Muted** (Ink at 70%): secondary text, Timeline dates, inactive tabs, resting icon buttons and icon links, neutral technology icons. 9.1:1 on Canvas.
- **Ink Subtle** (Ink at 50%): the Timeline's line, list bullets, resting decorative icons, disabled icon buttons, inactive carousel dots. 5.1:1 on flat Canvas or flat Surface. On a tile it is lower: the tile's `mix-blend-mode: screen` lets the ambient field lighten the backdrop, and `impeccable detect` measured 3.8–4.1:1 for 14px Ink Subtle text on a tile at 1440×900 (and 4.4:1 at 390×844, over the mobile photo), below AA's 4.5:1 for small text. **Decision (2026-12-14):** inactive tabs use Ink Muted, not Ink Subtle; Ink Subtle stays at 50%. Don't use Ink Subtle for small text on a tile.
- **Scrim** (black at 80%): behind every Modal, including the art lightbox.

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
- **Title** (700, 1.5rem / 24px from `sm` up, 1.25rem / 20px below `sm`): card titles (role, song) and a Modal's section headings. It steps down with Headline, so "Software Developer" fits on one line of a card at 390px.
- **Subtitle** (500, or 700 for the empty-state title; 1.25rem / 20px): the empty-state title.
- **Body** (500, 1rem / 16px, line-height 1.5): paragraphs and lists. Italic 500 for subtitles (company).
- **Label** (500 or 700, 0.875rem / 14px): dates (700, Ink Muted), small tabs, tooltips, "Tested with" and "Day-to-day tools".

Scale: 14 · 16 · 20 · 24 · 32 · 72 (a gentle ratio of about 1.25 up to 32, then a jump to display). No other sizes.

### Icon sizes
- **icon-lg** (36px, 48px from `md`): social links and the copy-email button, the maple leaf, an Empty State's optional icon.
- **icon-headline** (32px at `lg`, 14px below): the title-tile star.
- **icon-md** (24px): Spotify mark.
- **icon-sm** (20px): carousel prev/next, Close, neutral technology icons.
- Icons that accompany text take that text's size: Body (16px) for a card's expand icon and a subtitle's hackathon icon, Label (14px) for a link's icon.
- Technology logos are 24px images.

## Layout

The spacing scale (`2xs` to `2xl`, see the frontmatter) is declared as `--spacing-<name>` in the `@theme` block of `src/app/globals.css`, so each step is a Tailwind utility (`gap-md`, `p-lg`, `mt-xs`, `top-md`, …). Plain CSS uses the variables directly (`var(--spacing-md)`).

The layout widths below are tokens in the same namespace (`--spacing-container-sm`, `--spacing-column-aside`, …), used as `max-w-container-lg` and `w-column-aside`. Tailwind resolves sizing utilities from the spacing scale before its own container scale, so `max-w-md` or `w-lg` means 24px or 32px here, not Tailwind's 28rem or 32rem. Add a named layout token when you need a wider size.

- **Container:** single column with `max-width: 450px` below `lg`; `90%` up to `1000px` at `lg`; `1500px` at `2xl`, where the layout splits into a 430px right column and a left column (title + two scroll columns) that takes the rest. The page is `h-screen` at `2xl` with independent scroll regions; below that it scrolls as a whole. These widths are layout tokens (`container-sm` 450, `container-lg` 1000, `container-2xl` 1500, `column-aside` 430).
- **Image limits:** the same namespace holds the viewport-based limits for artwork: `artwork-height` (45vh) in its tile, `lightbox-width` (90vw) and `lightbox-height` (90vh) in the Lightbox. The Modal panel shares `lightbox-height`.
- **Modal width:** `modal` (928px), with 16px (`spacing.sm`) to the screen's edges when it is narrower.
- **Gutter:** 24px (`spacing.md`) between every tile, stack and column, and JS that depends on it measures the layout instead of repeating the number (marquee loop width).
- **Page padding:** 32px (`spacing.lg`) on all sides.
- **Tile padding:** 24px (`spacing.md`) on all sides. The one exception is `padding="compact"` (16px below `lg`), for a Timeline's cards, which share the narrow column with its line. Corner ornaments (star, status dot, Spotify mark) sit 24px from the top-right corner.
- **Vertical lists inside a scroll column** (timelines): 32px (`spacing.lg`) between entries, via `gap`, never per-item margins.
- **Breakpoints:** Tailwind defaults (`sm` 640, `md` 768, `lg` 1024, `2xl` 1536). Mobile background swap below `md` (`max-width: 767px`).
- **Scroll regions:** hidden scrollbars (`.scrollbar-hide`) with Edge Fades to show there's more content.

## Elevation & Depth

Flat, with tonal layering. No `box-shadow` anywhere, for elevation or glow.

- **Tile material:** Surface fill + `mix-blend-mode: screen` (so the ambient field glows through) + an SVG fractal-noise grain at 30% opacity in `::before`.
- **Edge fades:** a gradient from Surface at 50% to transparent: 64px tall on scroll regions, 32px wide on the marquee. The marquee also gets a 15% Surface wash.
- **Scrim:** behind every Modal.
- **Inside a Modal:** Surface Overlay, then Surface Raised for panels on it. Flat fills, no grain or blend mode.

**Shadow Vocabulary:** none.

**The No Lift Rule.** Tiles never cast shadows. Separation comes from the gutter and the blend mode.

**The No Glow Rule.** No colored halos. Status is shown by an opacity pulse (Status Live at 100% → 40%, 3s, ease-in-out), switched off under `prefers-reduced-motion`.

## Shapes

Every radius is declared as `--radius-<name>` in the `@theme` block of `src/app/globals.css`, so each is a Tailwind utility (`rounded-tile`, `rounded-media`, `rounded-sm`, `rounded-full`, `rounded-t-tile`, …). Plain CSS uses the variables directly (`var(--radius-tile)`).

- **Tile** (30px): every bento tile, a Modal's panel, Layer panels and Disclosures (so one 56px tall has fully round ends), and every scroll column that clips tiles (so fades and clipping match the tile corners).
- **Media** (10px): thumbnails, album art, the artwork frame.
- **Small** (4px): tooltips, the marquee clip.
- **Full:** status dot, carousel dots, Timeline dots, icon buttons (seen in their focus ring).

No borders anywhere, with one exception: the **Timeline**'s 2px Ink Subtle line and its 16px dots (2px Ink outline, filled with Ink while the entry is ongoing and with Canvas once it has ended). They draw time, not the edge of a container.

## Components

Shared primitives live in `src/components/ui/<Name>/`; page sections in `src/components/sections/`; page layouts in `src/components/layouts/`. See Component rules for the contract. The inventory is:

**Bento Tile** (`BentoBox`): the base container. Surface material, tile radius, 24px padding, flex column. Optional `title` renders a Headline `<h2>` (`titleAs` to change the level, never the look) above the body (Body, 500). `fill` stretches the body, as a flex column, to the height left under the title (the Art tile). `padding="compact"` tightens it to 16px below `lg`. `variant="label"` centers a lone title and takes no body ("Vancouver", "Fullstack Developer"). `className` lays out the tile itself (size, title-to-body gap, how its title and body align in it, as in the Title Tile and the Art tile's loading and empty states, and whether its text wraps: `whitespace-nowrap` keeps "Fullstack Developer" on one line), never its internals. It's never interactive itself, so it has no hover or focus state; an Entry Card lays a button over one.

**Title Tile** (section `TitleBox`): a Bento Tile with the Display `<h1>`, the only one on the page, centered below `lg` and bottom-left from `lg` up, and the star top-right. The `<h1>` goes in the tile's body, not its `title`, which is always Headline.

**Entry Header** (`EntryHeader`): a 48px media thumbnail beside a Title `<h2>`, over an italic subtitle if the Entry has one, 24px apart (16px below `lg`). The thumbnail is decorative. `hackathon` marks a Project built at a hackathon: a people-group icon (Body size, in the subtitle's color) sits 8px before the subtitle, which is the event's name. The icon is decorative too: screen readers get "Hackathon: " before the name, unless the name already says "Hackathon", so they hear the word once. An Entry Card and the Modal it opens share it.

**Entry Card** (`EntryCard`): a `compact` Bento Tile with an Entry Header and an expand icon (Ink Muted, Ink on hover, 150ms). A button covers the whole tile, named by the title and any subtitle (with the Entry Header's "Hackathon: " between them, as is the Modal), with the focus ring inside its edge because scroll columns clip. It opens a `panel` Modal with the Entry Details.

**Entry Details** (`EntryDetails`): the content of an Entry's Modal. The Entry Header and the dates (Label, 700, Ink Muted; right of the header from `sm`, under it below) stay in place over a `modal` Scroll Shadow with the description and, for a Project, its links (a list in one row that wraps, 24px apart and 8px between rows; each is its label, such as "GitHub" or "Devpost", with a Label-size icon, Ink Muted, underlined, Ink on hover, and opens in a new tab), then the Contributions (a list of Disclosures in stored order, each a Contribution's title that opens to its summary), then the Architecture (headed "Tech Stack"), the Day-to-day tools (a Label heading and Technology List, both Ink Muted) and the Learning Diary (its intro as a paragraph, over a list of Disclosures, each a lesson's title that opens to its body; a blank line in a body starts a new paragraph, 16px below the last). The Disclosures stack in one full-width column, 16px apart, and are all closed each time the Modal opens. While it has any links or Disclosures, they are the Scroll Shadow's Tab stops, so it isn't a stop itself. 32px between parts. Text is at most 65 characters wide. Parts the Entry doesn't have aren't shown.

**Architecture** (`Architecture`): the Layers in order (Frontend, Backend, Data, "CI/CD & operations"), 24px apart. Each is its name (Body) 8px above a Surface Raised panel of what it was built with, only as wide as its technologies, with tile corners and 16px/24px padding. A second panel holds what tested it, joined to the first by a neck of the same color that narrows to 6px, like a drop pulling apart. Names, "Tested with" (Label, Ink Muted) and logos share a left edge. From `lg` the panels are side by side, all 56px tall while their technologies fit on one line, with "Tested with" above its panel. Below `lg` the second is under the first, and "Tested with" is inside it. A Layer without tests is one panel; one with no technologies isn't shown.

**Disclosure** (`Disclosure`): a box that shows only its `title` until it is opened, as a native `<details>` and `<summary>`, for use inside a Modal. A Surface Raised panel with tile corners, no border and no grain. The whole title row, 16px/24px padding and at least 24px tall, is the control: the title in Body 700 (not a heading), with a chevron (Body size, Ink Muted, Ink on hover) on the right that turns over when it is open. Open, its body sits under the title in Ink Muted, 16px from the bottom. Title and body are at most 65 characters wide. Each box opens on its own, by click, Enter or Space; several can be open at once, and none remembers its state. The height animates over base with `::details-content` and `interpolate-size`, and the chevron turns over fast; both are instant under reduced motion, and a browser without them opens it instantly. Visible focus ring on the row. Stack them in a list (`ul > li`), 16px apart. The box's fill has no hover state: there is no hover token for a surface.

**Technology List** (`TechnologyList`): technologies as 24px full-color logos, each with its name 8px beside it, in the text color around it. One without a usable logo gets a neutral Ink Muted icon. `layout="wrap"` (default) is a wrapping row; `layout="columns"`, for a Layer's panel, has columns only as wide as their content (`grid-cols-auto-*`): two, or three when the nearest `@container` is at least 448px wide, and one when it is under 288px, too narrow for two. A name of several words ("Firebase Storage") wraps where its column is too narrow for it. From `lg` it is a wrapping row. The technologies and their logos are listed once, in `src/utils/technologies.ts`; check a new logo on the "Every technology" fixture, because many brands' dark logos vanish on these surfaces.

**Tabs** (`Tabs`): `role="tablist"` (required `label`) above the active tab's panel, one Tab stop, switched with the arrow keys, Home and End. Sizes `sm` (Label, 16px between tabs, 28px touch target) for views inside a tile and `lg` (Headline size, centered, 48px between tabs) for a page section, both at weight 500 and 24px above the panel. Inactive = Ink Muted, hover and active = Ink, 150ms ease-out. Visible focus ring. Panels mount when opened, so each one opens scrolled to the top.

**Timeline** (`Timeline`): an ordered list of Entry Cards along a 2px Ink Subtle line, 32px apart. It sorts its `entries` itself: ongoing first, then by most recent end (for a Project, the month of its last substantial commit). Ongoing Projects are ordered by last commit, most recent first, and ongoing Experiences by most recent start. Each has a dot on the line, filled while it is ongoing and hollow once it has ended, and its dates (Label, 700, Ink Muted, like "Sep 2025 – Present", or one date like "Jan 2026" if it starts and ends in the same month). From `lg` the dates sit left of the line, one end per line, level with the middle of the card. Below `lg` the line runs down the left edge and the dates sit on one line, 8px above the card. The line starts at the first dot and fades out beside the last card. Both the Experiences and Projects tabs use it.

**Icon Link** (`IconLink`): a link shown as a lone `icon`, Ink Muted at rest and Ink on hover (150ms), with a required `label` (its accessible name and its Tooltip text). Sizes `lg` (icon-lg, default) for a row of links that is its tile's content and `md` (icon-md) for a link in a tile's corner. `external` links open in a new tab with `rel="noopener noreferrer"`. Visible focus ring that fits the icon. The section places it, and keeps a corner link's `label` short enough ("Spotify") for its Tooltip to stay centered on it.

**Icon Button** (`IconButton`): a button shown as a lone `icon`, Ink Muted at rest and Ink on hover, with a required `label` (its accessible name). Sizes `sm` (icon-sm in a round 24px hit area, default) for a tile's controls and `lg` (icon-lg in a hit area that fits it, like an Icon Link) for a row of Icon Links. `disabled` = Ink Subtle, no hover. Visible focus ring, shaped like the hit area. It takes the native button props but no `className`: wrap it to position it.

**Copy Button** (`CopyButton`): an `lg` Icon Button with a Tooltip, in a row of Icon Links, that copies `value`. Its `label` is its accessible name and its Tooltip text. For 2s after a copy, the Tooltip says "Copied to clipboard!" and stays open without hover or focus, so touch devices show it too; it keeps that text while it fades out. A polite live region announces every copy, and is the only thing that does: the button takes no ARIA from its Tooltip. If the browser refuses the copy or has no clipboard, nothing changes.

**Tooltip** (`Tooltip`): Surface fill, Label text (500), small radius, 4px 8px padding, 8px above its trigger and centered on it. Where that would cut it off at the side of a container that clips, or of the screen, it moves over just enough to fit. Shows on hover **and** keyboard focus; fades over 300ms. `children` renders the trigger and spreads the ARIA props it is given. `purpose="label"` (default) makes the text the trigger's accessible name; `purpose="description"` adds it to a trigger that has its own name. `open` keeps it showing without hover or focus, for text that reports what the trigger just did.

**Edge Fade** (`EdgeFade`): a Surface 50% → transparent gradient on one `side` (`top | bottom | left | right`) of a `relative` container, rendered after the content it covers. Sizes `lg` (64px, default) for scroll regions and `sm` (32px) for the marquee. `corners="tile"` rounds it where the container has tile corners, as in a scroll column; the default is `square`. `visible` (default `true`) fades it in and out over 300ms. Decorative: it never takes the pointer.

**Scroll Shadow** (`ScrollShadow`): a scroll container that shows top and bottom Edge Fades when there is overflow in that direction. `fadeSize` is the Edge Fade size. While it overflows and holds nothing focusable, it is a keyboard stop itself. `variant="column"` (default) is for a column of tiles: it fills its container and has tile corners, with the focus ring drawn inside its edge (`focus-ring-inset`), because the columns it fills clip. As a stop it is a `region` named by the required `label`; otherwise it has no role, so a column that is only layout adds no landmark. `variant="modal"` is for the part of a Modal under its header: as tall as its content up to the height left, with square corners and a hidden scrollbar. It keeps its scrolling from reaching the page behind.

**Modal** (`Modal`): a native modal `<dialog>` over the Scrim, centered, named by `label`, with a Close Icon Button that takes the focus on open. Tab and Shift+Tab go around its controls and never leave it. Escape, a scrim click (pressed and released on the scrim) and Close all close it and return the focus to the opener, passed as `openerRef`. Keep it rendered and toggle `open`; unmounting it loses the focus. `variant="panel"` is a Surface Overlay panel with tile corners, at most 928px wide and 90% of the screen tall (below `sm`, the screen minus 16px on each side), with Close 24px from its corner. `variant="media"` has no panel and fits its content, with Close 8px from the corner, for the Lightbox.

**Lightbox** (`Lightbox`): one enlarged image in a `media` Modal, at most 90% of the screen each way (`lightbox-width`, `lightbox-height`). `alt` names both the image and the dialog. A blurred copy of the image holds its place until it has loaded and fades in (300ms).

**Empty State** (`EmptyState`): a centered Subtitle `title` (700) over a Body `message`, both Ink Muted, 16px apart, for content that is loading or missing. Not Ink Subtle: the message measured 3.9:1 at 50% on the Art tile at 1440×900 (6:1 at 70%). The section places it: today only in a tile, at least 200px tall so it doesn't collapse (the Art tile). Two options are available for a section with no content, but nothing on the site uses them now: an `icon` above the title, a decorative emoji at icon-lg and Ink Subtle (as 50% opacity, since emoji ignore `color`), and placing it straight on the page with 64px above and below.

**Art Carousel** (section): a framed artwork (media radius, at most `artwork-height` below `lg`), itself a button ("Enlarge …", visible focus ring) that opens the Lightbox, Icon Button prev/next (desktop), dot pagination (8px dots, Ink / Ink Subtle, each centered in a 24px hit area, with 8px between hit areas), and swipe on touch. Each artwork has alt text that says what it shows.

**Marquee** (section `MostUsedApps`): an endless row of 48px app icons with left/right Edge Fades. The row runs edge to edge and sizes the tile (title, gutter, icons, padding), with no fixed height. It slows from 60 to 20px/s on hover and stops under reduced motion, also when the setting changes while it runs. Each icon's alt text is the app's name. The duplicate set is `aria-hidden`.

**Live Dot:** a 12px Status Live dot at the tile's top-right, with an opacity-only pulse (100% → 40%, 3s) that stops under reduced motion.

**Ambient Background** (`GradientBackground`): the desktop-only animated blob field, `aria-hidden`, palette as component config (see Colors). Each instance on a page keeps its own motion and colors. Under reduced motion it is static, at the animation's first frame.

### Motion

The durations are declared as `--transition-duration-<name>` in the `@theme` block of `src/app/globals.css`. Tailwind's default transition is set to fast and ease-out, so a bare `transition-colors` or `transition-opacity` is already right for hovers and tabs; add `duration-base` for fades. The Live Dot's pulse is `animate-pulse-live`, always used behind `motion-safe:`.

- **fast** (150ms, ease-out): hover and opacity changes, tabs, a Disclosure's chevron turning.
- **base** (300ms, ease-out): fades of tooltips, edge fades and lightbox images, and a Disclosure's height as it opens and closes (`.disclosure` in `globals.css`).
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
- **Don't** add drop shadows, glows or borders (the Timeline's line and dots are the one exception).
- **Don't** use font weights other than 500 and 700.
- **Don't** hard-code `#131313`, `white`, `black/80` or arbitrary `[..px]` values in components. Use the tokens.
- **Don't** use transitions longer than 300ms for UI feedback.

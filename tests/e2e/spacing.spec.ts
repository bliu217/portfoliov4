import { test, expect, type Page } from "@playwright/test";
import { gotoSettled, isMobile, tile } from "./helpers";

/**
 * Page-level spacing and layout checks for sections and layouts that have no
 * fixture page. Expected values are DESIGN.md's, written out rather than read
 * from the CSS tokens, so a wrong token value fails here.
 */

const PAGE_PADDING = 32;
const GUTTER = 24;
const TILE_PADDING = 24;
const COLUMN_ASIDE = 430;
const SWITCHER_MARGIN = 32;
const TAB_GAP = 48;
const TIMELINE_GAP = 32;
const ICON_SIZE = 48;
/** Line height of a tile's headline, below `sm` and from `sm` up. */
const HEADLINE_LINE = { mobile: 36, desktop: 48 };

/** The bounding box of the tile that holds `text`. */
async function tileBox(page: Page, text: string) {
  return (await tile(page, text).boundingBox())!;
}

// Content width = container width (450px below `lg`, 90% up to 1000px at `lg`,
// up to 1500px at `2xl`) minus the padding on both sides.
for (const [width, container] of [
  [390, 390],
  [800, 450],
  [1440, 1000],
  [1920, 1500],
] as const) {
  test(`the page is padded ${PAGE_PADDING}px inside a ${container}px container at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 900 });
    await gotoSettled(page, "/");
    const title = await tileBox(page, "Bernard");
    const apps = await tileBox(page, "Most Used Apps");
    const left = (width - container) / 2 + PAGE_PADDING;
    expect(title.x).toBeCloseTo(left, 0);
    expect(title.y).toBeCloseTo(PAGE_PADDING, 0);
    // The apps tile is always in the rightmost column.
    expect(apps.x + apps.width).toBeCloseTo(width - left, 0);
  });
}

// `2xl` starts at 1536px, where the container is still 90% of the viewport.
for (const [width, container] of [
  [1536, 1382.4],
  [1600, 1440],
  [1920, 1500],
] as const) {
  test(`at ${width}px the right column is ${COLUMN_ASIDE}px wide and the left column takes the rest`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 900 });
    await gotoSettled(page, "/");
    const left = await tileBox(page, "Bernard");
    const right = await tileBox(page, "Most Used Apps");
    expect(right.width).toBeCloseTo(COLUMN_ASIDE, 0);
    expect(left.width).toBeCloseTo(container - 2 * PAGE_PADDING - GUTTER - COLUMN_ASIDE, 0);
    expect(right.x - (left.x + left.width)).toBeCloseTo(GUTTER, 0);
    // Neither the page container nor any scroll column inside it overflows sideways.
    const overflows = await page
      .locator("main > div, main .scrollbar-hide")
      .evaluateAll((els) => els.map((el) => el.scrollWidth - el.clientWidth));
    expect(overflows.length).toBeGreaterThan(1);
    expect(overflows.filter((px) => px > 0)).toEqual([]);
  });
}

test(`the Experiences/Projects switcher sits ${SWITCHER_MARGIN}px below the top of its column, ${TAB_GAP}px between tabs`, async ({
  page,
}) => {
  await gotoSettled(page, "/");
  const header = await tileBox(page, "Bernard");
  const experiences = (await page
    .getByRole("tab", { name: "Experiences", exact: true })
    .boundingBox())!;
  const projects = (await page
    .getByRole("tab", { name: "Projects", exact: true })
    .boundingBox())!;
  const columnTop = header.y + header.height + GUTTER;
  expect(experiences.y - columnTop).toBeCloseTo(SWITCHER_MARGIN, 0);
  expect(projects.x - (experiences.x + experiences.width)).toBeCloseTo(TAB_GAP, 0);
});

test(`the Experiences tab is a list of dated cards, ${TIMELINE_GAP}px apart`, async ({ page }) => {
  await gotoSettled(page, "/");
  const entries = page
    .getByRole("tabpanel", { name: "Experiences", exact: true })
    .getByRole("listitem");
  await expect(entries).toHaveText([
    /^September 2025 - April 2026Software Developer/,
    /^September 2025 - presentDeveloper/,
  ]);
  const first = (await entries.nth(0).boundingBox())!;
  const second = (await entries.nth(1).boundingBox())!;
  expect(second.y - (first.y + first.height)).toBeCloseTo(TIMELINE_GAP, 0);
});

test("the Most Used Apps marquee loops by one icon set plus the gap set in CSS", async ({ page }) => {
  // Motion is what's under test.
  await page.emulateMedia({ reducedMotion: "no-preference" });
  // A gap other than the default gutter, in place before the marquee measures itself.
  const gap = 40;
  await page.addInitScript((px) => {
    const sheet = new CSSStyleSheet();
    sheet.replaceSync(`:root { --spacing-md: ${px}px !important; }`);
    document.adoptedStyleSheets = [sheet];
  }, gap);
  await gotoSettled(page, "/");
  // 11 icons, each followed by the gap.
  const loop = 11 * (ICON_SIZE + gap);

  // The duplicate set takes over when the first jumps back, so the jump has to
  // be exactly one loop or the row visibly skips.
  const firstIcon = page.getByRole("img", { name: "Cursor", exact: true }).first();
  const x = async () => (await firstIcon.boundingBox())!.x;
  const start = await x();
  await page.clock.runFor(15_000); // at 60px/s, about 900px of the 968px loop
  let previous = await x();
  expect(previous).toBeLessThan(start - 800);
  let jump = 0;
  for (let i = 0; i < 60 && jump <= 0; i++) {
    await page.clock.runFor(50);
    const current = await x();
    jump = current - previous;
    previous = current;
  }
  // Minus the ~3px it scrolled during the 50ms step.
  expect(Math.abs(jump + 3 - loop)).toBeLessThan(2);
});

test("the Most Used Apps tile is as tall as its title, gap, icons and padding", async ({
  page,
}, testInfo) => {
  await gotoSettled(page, "/");
  const apps = await tileBox(page, "Most Used Apps");
  const icon = (await page.getByRole("img", { name: "Cursor", exact: true }).first().boundingBox())!;
  const headline = isMobile(testInfo) ? HEADLINE_LINE.mobile : HEADLINE_LINE.desktop;
  expect(apps.height).toBeCloseTo(headline + GUTTER + ICON_SIZE + 2 * TILE_PADDING, 0);
  expect(apps.y + apps.height - (icon.y + icon.height)).toBeCloseTo(TILE_PADDING, 0);
  // The row runs edge to edge, ignoring the tile's side padding.
  expect(icon.x).toBeCloseTo(apps.x, 0);
});

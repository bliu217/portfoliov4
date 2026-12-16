import { test, expect, type Page } from "@playwright/test";
import { gotoSettled, isMobile } from "./helpers";

/**
 * Page-level spacing and layout checks for sections and layouts that have no
 * fixture page. Expected values are DESIGN.md › Layout's.
 */

const PAGE_PADDING = 32;

/** The bounding box of the tile that holds `text`. */
async function tileBox(page: Page, text: string) {
  const tile = page
    .locator(".bento-component")
    .filter({ has: page.getByText(text, { exact: true }) });
  return (await tile.boundingBox())!;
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
  test(`at ${width}px the right column is 430px wide and the left column takes the rest`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 900 });
    await gotoSettled(page, "/");
    const left = await tileBox(page, "Bernard");
    const right = await tileBox(page, "Most Used Apps");
    expect(right.width).toBeCloseTo(430, 0);
    expect(left.width).toBeCloseTo(container - 2 * PAGE_PADDING - 24 - 430, 0);
    expect(right.x - (left.x + left.width)).toBeCloseTo(24, 0);
    const overflow = await page
      .locator("main > div")
      .evaluate((el) => el.scrollWidth - el.clientWidth);
    expect(overflow).toBe(0);
  });
}

test("the Experiences/Projects switcher sits 32px below the top of its column, 48px between tabs", async ({
  page,
}) => {
  await gotoSettled(page, "/");
  const header = await tileBox(page, "Bernard");
  const experiences = (await page
    .getByRole("button", { name: "Experiences", exact: true })
    .boundingBox())!;
  const projects = (await page
    .getByRole("button", { name: "Projects", exact: true })
    .boundingBox())!;
  const columnTop = header.y + header.height + 24; // one gutter below the title tile
  expect(experiences.y - columnTop).toBeCloseTo(32, 0);
  expect(projects.x - (experiences.x + experiences.width)).toBeCloseTo(48, 0);
});

test("the Most Used Apps marquee loops by one icon set plus the gap set in CSS", async ({ page }) => {
  // Motion is what's under test.
  await page.emulateMedia({ reducedMotion: "no-preference" });
  // A gap other than the default 24px, in place before the marquee measures itself.
  await page.addInitScript(() => {
    const sheet = new CSSStyleSheet();
    sheet.replaceSync(":root { --spacing-md: 40px !important; }");
    document.adoptedStyleSheets = [sheet];
  });
  await gotoSettled(page, "/");
  // 11 icons of 48px, each followed by 40px.
  const loop = 11 * (48 + 40);

  // The duplicate set takes over when the first jumps back, so the jump has to
  // be exactly one loop or the row visibly skips.
  const firstIcon = page.getByRole("img", { name: "cursor", exact: true }).first();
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
  const tile = await tileBox(page, "Most Used Apps");
  const icon = (await page.getByRole("img", { name: "cursor", exact: true }).first().boundingBox())!;
  // Headline line (48px, 36px below `sm`) + 24px gap + 48px icons + 2 × 24px padding.
  expect(tile.height).toBeCloseTo(isMobile(testInfo) ? 156 : 168, 0);
  expect(tile.y + tile.height - (icon.y + icon.height)).toBeCloseTo(24, 0);
  // The row runs edge to edge, ignoring the tile's side padding.
  expect(icon.x).toBeCloseTo(tile.x, 0);
});

import { test, expect, type Page } from "@playwright/test";
import { gotoSettled } from "./helpers";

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

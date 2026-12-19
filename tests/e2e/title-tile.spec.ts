import { test, expect } from "@playwright/test";
import { gotoSettled, isMobile, tile } from "./helpers";

/**
 * The title tile (sections/TitleBox.tsx), which has no fixture page. Positions
 * are DESIGN.md's (Components › Title Tile, Layout › Tile padding), written out.
 */

const NAME = "Bernard";
const TILE_PADDING = 24;

test("the name is the page's only level 1 heading", async ({ page }) => {
  await gotoSettled(page, "/");
  const heading = page.getByRole("heading", { level: 1 });
  await expect(heading).toHaveCount(1);
  await expect(heading).toHaveAccessibleName(NAME);
});

test("the name sits bottom-left at `lg` and centered below it, the star top-right", async ({
  page,
}, testInfo) => {
  await gotoSettled(page, "/");
  const box = (await tile(page, NAME).boundingBox())!;
  const name = (await page.getByText(NAME, { exact: true }).boundingBox())!;
  const star = (await page.locator('svg[data-icon="star"]').boundingBox())!;

  if (isMobile(testInfo)) {
    expect(name.x + name.width / 2).toBeCloseTo(box.x + box.width / 2, 0);
    expect(name.y + name.height / 2).toBeCloseTo(box.y + box.height / 2, 0);
  } else {
    expect(name.x - box.x).toBeCloseTo(TILE_PADDING, 0);
    expect(box.y + box.height - (name.y + name.height)).toBeCloseTo(TILE_PADDING, 0);
  }
  expect(star.y - box.y).toBeCloseTo(TILE_PADDING, 0);
  expect(box.x + box.width - (star.x + star.width)).toBeCloseTo(TILE_PADDING, 0);
});

import { test, expect } from "@playwright/test";
import { axeViolations, fixture, openFixture } from "@e2e/helpers";
import { ids } from "./BentoBox.fixtures";

/**
 * BentoBox is never interactive, so it has no hover/focus/selected states:
 * coverage is rendering, accessibility and visuals per variant.
 * Its title is a plain div, not a heading, so there is no role or accessible
 * name to assert on yet (audit C6, #9).
 */

test.describe("BentoBox", () => {
  test("title-only tile shows just its title", async ({ page }) => {
    await openFixture(page, "BentoBox");
    const tile = fixture(page, ids.titleOnly);
    await expect(tile).toHaveText("Vancouver");
  });

  test("tile with body shows its title above the body", async ({ page }) => {
    await openFixture(page, "BentoBox");
    const tile = fixture(page, ids.withBody);
    await expect(tile.getByText("About me", { exact: true })).toBeVisible();
    await expect(tile.getByText(/I build things for the web/)).toBeVisible();
    const title = await tile.getByText("About me", { exact: true }).boundingBox();
    const body = await tile.getByText(/I build things for the web/).boundingBox();
    expect(title!.y + title!.height).toBeLessThanOrEqual(body!.y);
  });

  test("tile with children and no title shows only its children", async ({ page }) => {
    await openFixture(page, "BentoBox");
    const tile = fixture(page, ids.childrenOnly);
    await expect(tile.locator("svg")).toBeVisible();
    await expect(tile).toHaveText("");
    // The maple leaf is decorative: hidden from assistive tech, no image role.
    await expect(tile.getByRole("img")).toHaveCount(0);
  });

  test("fixtures page has no axe violations", async ({ page }) => {
    await openFixture(page, "BentoBox", { frozen: false });
    expect(await axeViolations(page)).toEqual([]);
  });

  for (const id of Object.values(ids)) {
    test(`${id} looks right`, async ({ page }) => {
      await openFixture(page, "BentoBox");
      await expect(fixture(page, id)).toHaveScreenshot(`${id}.png`);
    });
  }
});

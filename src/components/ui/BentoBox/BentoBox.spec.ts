import { test, expect } from "@playwright/test";
import { axeViolations, fixture, openFixture } from "../../../../tests/e2e/helpers";

/**
 * BentoBox is never interactive, so it has no hover/focus/selected states:
 * coverage is rendering, accessibility and visuals per variant.
 */

test.describe("BentoBox", () => {
  test("title-only tile shows just its title", async ({ page }) => {
    await openFixture(page, "BentoBox");
    const tile = fixture(page, "title-only");
    await expect(tile).toHaveText("Vancouver");
  });

  test("tile with body shows its title above the body", async ({ page }) => {
    await openFixture(page, "BentoBox");
    const tile = fixture(page, "with-body");
    await expect(tile.getByText("About me", { exact: true })).toBeVisible();
    await expect(tile.getByText(/I build things for the web/)).toBeVisible();
    const title = await tile.getByText("About me", { exact: true }).boundingBox();
    const body = await tile.getByText(/I build things for the web/).boundingBox();
    expect(title!.y + title!.height).toBeLessThanOrEqual(body!.y);
  });

  test("fixtures page has no axe violations", async ({ page }) => {
    await openFixture(page, "BentoBox", { frozen: false });
    expect(await axeViolations(page)).toEqual([]);
  });

  for (const id of ["title-only", "with-body"]) {
    test(`${id} looks right`, async ({ page }) => {
      await openFixture(page, "BentoBox");
      await expect(fixture(page, id)).toHaveScreenshot(`${id}.png`);
    });
  }
});

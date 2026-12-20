import { test, expect } from "@playwright/test";
import { ARTWORKS, PAGES, gotoSettled, settle } from "./helpers";

/**
 * Visual baselines, captured BEFORE the design-system cleanup.
 * A diff here means something visible changed. If the change is intentional,
 * update with `npm run test:e2e:update` and explain why in the PR.
 * Never update snapshots just to make a test pass.
 */

for (const { name, path } of PAGES) {
  test(`${name} page`, async ({ page }) => {
    await gotoSettled(page, path);
    await expect(page).toHaveScreenshot(`${name}.png`, { fullPage: true });
  });
}

test.describe("home: interactive states", () => {
  test("projects tab selected", async ({ page }) => {
    await gotoSettled(page, "/");
    await page.getByRole("tab", { name: "Projects", exact: true }).click();
    await settle(page);
    await expect(page).toHaveScreenshot("home-projects-tab.png", { fullPage: true });
  });

  test("entry modal open", async ({ page }) => {
    await gotoSettled(page, "/");
    await page.getByRole("button", { name: "Software Developer, Co-op @ Global Relay" }).click();
    await settle(page);
    await expect(page).toHaveScreenshot("home-entry-modal.png");
  });

  test("art modal open", async ({ page }) => {
    await gotoSettled(page, "/");
    await page.getByRole("img", { name: ARTWORKS[0] }).click();
    await settle(page);
    await expect(page).toHaveScreenshot("home-art-modal.png");
  });
});

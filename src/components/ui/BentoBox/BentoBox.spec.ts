import { test, expect } from "@playwright/test";
import { AXE, expectFixtureHasNoNewAxeViolations } from "@e2e/axe-ratchet";
import { SM, fixture, openFixture } from "@e2e/helpers";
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

  // DESIGN.md › Typography: Headline is 24px below `sm` (640px), 32px from `sm` up.
  for (const [width, size] of [
    [SM - 1, "24px"],
    [SM, "32px"],
  ] as const) {
    test(`title is Headline (${size}) at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await openFixture(page, "BentoBox");
      for (const [id, title] of [
        [ids.titleOnly, "Vancouver"],
        [ids.withBody, "About me"],
      ]) {
        const el = fixture(page, id).getByText(title, { exact: true });
        await expect(el).toHaveCSS("font-size", size);
        await expect(el).toHaveCSS("font-weight", "700");
      }
    });
  }

  test("fixtures page has no new axe violations", AXE, async ({ page }, testInfo) => {
    await expectFixtureHasNoNewAxeViolations(page, testInfo, "BentoBox");
  });

  for (const id of Object.values(ids)) {
    test(`${id} looks right`, async ({ page }) => {
      await openFixture(page, "BentoBox");
      await expect(fixture(page, id)).toHaveScreenshot(`${id}.png`);
    });
  }
});

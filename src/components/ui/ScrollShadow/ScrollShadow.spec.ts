import { test, expect } from "@playwright/test";
import { AXE, expectFixtureHasNoNewAxeViolations } from "@e2e/axe-ratchet";
import { fixture, openFixture, RADIUS, TRANSITIONS, transitionOf } from "@e2e/helpers";
import { ids } from "./ScrollShadow.fixtures";

/**
 * ScrollShadow is not interactive itself: it is a scroll container that shows
 * a Surface edge fade on each side that has more content. The fades are
 * decorative, so they are checked visually, at rest and after scrolling.
 */

test.describe("ScrollShadow", () => {
  test("overflowing content can be scrolled to its end", async ({ page }) => {
    await openFixture(page, "ScrollShadow");
    const last = fixture(page, ids.overflowing).getByText("Tile 6");
    await expect(last).not.toBeInViewport();
    await last.scrollIntoViewIfNeeded();
    await expect(last).toBeInViewport();
  });

  test("edge fades use the tile radius and fade at the base duration", async ({ page }) => {
    await openFixture(page, "ScrollShadow");
    const fades = fixture(page, ids.overflowing).locator("[class*='bg-linear-to-']");
    await expect(fades).toHaveCount(2);
    const [top, bottom] = await fades.all();
    await expect(top).toHaveCSS("border-radius", `${RADIUS.tile} ${RADIUS.tile} 0px 0px`);
    await expect(bottom).toHaveCSS("border-radius", `0px 0px ${RADIUS.tile} ${RADIUS.tile}`);
    for (const fade of [top, bottom]) {
      expect(await transitionOf(fade, "opacity")).toEqual(TRANSITIONS.base);
    }
  });

  test("fixtures page has no new axe violations", AXE, async ({ page }, testInfo) => {
    await expectFixtureHasNoNewAxeViolations(page, testInfo, "ScrollShadow");
  });

  test("at the top, only the bottom fade shows", async ({ page }) => {
    await openFixture(page, "ScrollShadow");
    await expect(fixture(page, ids.overflowing)).toHaveScreenshot("overflowing-top.png");
  });

  test("in the middle, both fades show", async ({ page }) => {
    await openFixture(page, "ScrollShadow");
    const region = fixture(page, ids.overflowing);
    await region.getByText("Tile 3").evaluate((el) => el.scrollIntoView({ block: "center" }));
    await expect(region).toHaveScreenshot("overflowing-middle.png");
  });

  test("at the bottom, only the top fade shows", async ({ page }) => {
    await openFixture(page, "ScrollShadow");
    const region = fixture(page, ids.overflowing);
    await region.getByText("Tile 6").evaluate((el) => el.scrollIntoView({ block: "end" }));
    await expect(region).toHaveScreenshot("overflowing-bottom.png");
  });

  test("content that fits shows no fades", async ({ page }) => {
    await openFixture(page, "ScrollShadow");
    await expect(fixture(page, ids.fits)).toHaveScreenshot("fits.png");
  });
});

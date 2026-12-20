import { test, expect, type Page } from "@playwright/test";
import { AXE, expectFixtureHasNoNewAxeViolations } from "@e2e/axe-ratchet";
import {
  fixture,
  isMobile,
  openFixture,
  RADIUS,
  tokenColor,
  TRANSITIONS,
  transitionOf,
} from "@e2e/helpers";
import { ids } from "./Tooltip.fixtures";

/** The trigger in fixture `id`, and its tooltip: hidden ones have no role to find them by. */
function parts(page: Page, id: string) {
  const region = fixture(page, id);
  return {
    region,
    trigger: region.getByRole(id === ids.label ? "link" : "button"),
    tooltip: region.getByRole("tooltip", { includeHidden: true }),
  };
}

test.describe("Tooltip", () => {
  test("a label tooltip names its trigger, even while hidden", async ({ page }) => {
    await openFixture(page, "Tooltip");
    const { trigger, tooltip } = parts(page, ids.label);
    await expect(tooltip).toBeHidden();
    await expect(trigger).toHaveAccessibleName("GitHub");
    await expect(trigger).toHaveAccessibleDescription("");
  });

  test("a description tooltip describes its trigger and leaves its name alone", async ({ page }) => {
    await openFixture(page, "Tooltip");
    const { trigger, tooltip } = parts(page, ids.description);
    await expect(tooltip).toBeHidden();
    await expect(trigger).toHaveAccessibleName("Email");
    await expect(trigger).toHaveAccessibleDescription("Copies the address to your clipboard");
  });

  test("shows on keyboard focus and hides when focus leaves", async ({ page }) => {
    await openFixture(page, "Tooltip");
    const label = parts(page, ids.label);
    const description = parts(page, ids.description);
    await page.keyboard.press("Tab");
    await expect(label.trigger).toBeFocused();
    await expect(label.tooltip).toBeVisible();
    await expect(label.tooltip).toHaveCSS("opacity", "1");
    await expect(description.tooltip).toBeHidden();
    await page.keyboard.press("Tab");
    await expect(description.trigger).toBeFocused();
    await expect(description.tooltip).toBeVisible();
    await expect(label.tooltip).toBeHidden();
  });

  test("shows on hover and hides when the pointer leaves", async ({ page }, testInfo) => {
    test.skip(isMobile(testInfo), "touch devices have no hover");
    await openFixture(page, "Tooltip");
    const { trigger, tooltip } = parts(page, ids.label);
    await trigger.hover();
    await expect(tooltip).toBeVisible();
    await expect(tooltip).toHaveCSS("opacity", "1");
    await page.mouse.move(0, 0);
    await expect(tooltip).toBeHidden();
  });

  test("focus from a click doesn't keep it open", async ({ page }) => {
    await openFixture(page, "Tooltip");
    const { trigger, tooltip } = parts(page, ids.description);
    await trigger.click();
    await page.mouse.move(0, 0);
    await expect(trigger).toBeFocused();
    await expect(tooltip).toBeHidden();
  });

  test("open shows it with no hover or focus", async ({ page }) => {
    await openFixture(page, "Tooltip");
    const { trigger, tooltip } = parts(page, ids.open);
    await expect(trigger).not.toBeFocused();
    await expect(tooltip).toBeVisible();
    await expect(tooltip).toHaveCSS("opacity", "1");
    await expect(trigger).toHaveAccessibleDescription("Saved!");
  });

  // DESIGN.md › Components › Tooltip.
  test("is a Surface label, 8px above its trigger and centered on it", async ({ page }) => {
    await openFixture(page, "Tooltip");
    const { trigger, tooltip } = parts(page, ids.label);
    await page.keyboard.press("Tab");
    await expect(tooltip).toHaveCSS("background-color", await tokenColor(page, "surface"));
    await expect(tooltip).toHaveCSS("color", await tokenColor(page, "ink"));
    await expect(tooltip).toHaveCSS("font-size", "14px");
    await expect(tooltip).toHaveCSS("font-weight", "500");
    await expect(tooltip).toHaveCSS("padding", "4px 8px");
    await expect(tooltip).toHaveCSS("border-radius", RADIUS.sm);
    const anchor = (await trigger.boundingBox())!;
    const box = (await tooltip.boundingBox())!;
    expect(anchor.y - (box.y + box.height)).toBeCloseTo(8, 0);
    const offCenter = anchor.x + anchor.width / 2 - (box.x + box.width / 2);
    expect(Math.abs(offCenter)).toBeLessThanOrEqual(1);
  });

  for (const id of [ids.atStart, ids.atEnd]) {
    test(`${id}: moves over just enough to stay inside the box that clips it`, async ({ page }) => {
      await openFixture(page, "Tooltip");
      const { region, trigger, tooltip } = parts(page, id);
      await trigger.focus();
      await expect(tooltip).toBeVisible();
      const clip = (await region.boundingBox())!;
      const box = (await tooltip.boundingBox())!;
      if (id === ids.atStart) expect(box.x).toBeCloseTo(clip.x, 0);
      else expect(box.x + box.width).toBeCloseTo(clip.x + clip.width, 0);
    });
  }

  test("fades at the base duration and eases out", async ({ page }) => {
    await openFixture(page, "Tooltip");
    const { tooltip } = parts(page, ids.label);
    expect(await transitionOf(tooltip, "opacity")).toEqual(TRANSITIONS.base);
  });

  test("fixtures page has no new axe violations", AXE, async ({ page }, testInfo) => {
    await expectFixtureHasNoNewAxeViolations(page, testInfo, "Tooltip");
  });

  for (const id of Object.values(ids)) {
    // The tooltip covers too few pixels for the default tolerance, a share of the fixture.
    const STATE = { maxDiffPixels: 20 };

    test(`${id} looks right at rest`, async ({ page }) => {
      await openFixture(page, "Tooltip");
      await expect(fixture(page, id)).toHaveScreenshot(`${id}.png`, STATE);
    });

    test(`${id} looks right on keyboard focus`, async ({ page }) => {
      await openFixture(page, "Tooltip");
      const { region, trigger } = parts(page, id);
      // Focus from script counts as keyboard focus until the mouse is used.
      await trigger.focus();
      await expect(region).toHaveScreenshot(`${id}-focus.png`, STATE);
    });

    test(`${id} looks right on hover`, async ({ page }, testInfo) => {
      test.skip(isMobile(testInfo), "touch devices have no hover");
      await openFixture(page, "Tooltip");
      const { region, trigger } = parts(page, id);
      await trigger.hover();
      await expect(region).toHaveScreenshot(`${id}-hover.png`, STATE);
    });
  }
});

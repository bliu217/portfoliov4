import { test, expect, type Page } from "@playwright/test";
import { AXE, expectFixtureHasNoNewAxeViolations } from "@e2e/axe-ratchet";
import {
  expectFocusRing,
  fixture,
  isMobile,
  openFixture,
  tokenColor,
  TRANSITIONS,
  transitionOf,
} from "@e2e/helpers";
import { ids } from "./IconButton.fixtures";

/** The button in fixture `id`, and the count of clicks that reached its handler. */
function parts(page: Page, id: string) {
  const region = fixture(page, id);
  return {
    region,
    button: region.getByRole("button"),
    clicks: region.getByRole("status", { name: "Clicks" }),
  };
}

test.describe("IconButton", () => {
  test("is a button named by its label, with a decorative icon", async ({ page }) => {
    await openFixture(page, "IconButton");
    for (const id of Object.values(ids)) {
      const { button } = parts(page, id);
      await expect(button).toHaveAccessibleName("Next");
      await expect(button.locator("svg")).toHaveAttribute("aria-hidden", "true");
    }
  });

  test("acts on a click, Enter and Space", async ({ page }) => {
    await openFixture(page, "IconButton");
    const { button, clicks } = parts(page, ids.enabled);
    await button.click();
    await expect(clicks).toHaveText("1");
    await page.keyboard.press("Enter");
    await expect(clicks).toHaveText("2");
    await page.keyboard.press("Space");
    await expect(clicks).toHaveText("3");
  });

  test("disabled: ignores clicks and is skipped by Tab", async ({ page }) => {
    await openFixture(page, "IconButton");
    const { button, clicks } = parts(page, ids.disabled);
    await expect(button).toBeDisabled();
    await button.click({ force: true });
    await expect(clicks).toHaveText("0");
    await parts(page, ids.enabled).button.focus();
    await page.keyboard.press("Tab");
    await expect(parts(page, ids.large).button).toBeFocused();
  });

  test("sm is a 24px target around a 20px icon", async ({ page }) => {
    await openFixture(page, "IconButton");
    for (const id of [ids.enabled, ids.disabled]) {
      const { button } = parts(page, id);
      const box = (await button.boundingBox())!;
      expect(box.width).toBeGreaterThanOrEqual(24);
      expect(box.height).toBeGreaterThanOrEqual(24);
      await expect(button.locator("svg")).toHaveCSS("font-size", "20px");
    }
  });

  // DESIGN.md › Typography › Icon sizes.
  test("lg is an icon-lg icon, with a target that fits it", async ({ page }, testInfo) => {
    await openFixture(page, "IconButton");
    for (const id of [ids.large, ids.largeDisabled]) {
      const { button } = parts(page, id);
      const icon = button.locator("svg");
      await expect(icon).toHaveCSS("font-size", isMobile(testInfo) ? "36px" : "48px");
      expect(await button.boundingBox(), id).toEqual(await icon.boundingBox());
    }
  });

  test("rests at Ink Muted, or Ink Subtle when disabled", async ({ page }) => {
    await openFixture(page, "IconButton");
    for (const id of [ids.enabled, ids.large]) {
      const { button } = parts(page, id);
      await expect(button).toHaveCSS("color", await tokenColor(page, "ink-muted"));
      expect(await transitionOf(button, "color")).toEqual(TRANSITIONS.fast);
    }
    for (const id of [ids.disabled, ids.largeDisabled]) {
      await expect(parts(page, id).button).toHaveCSS("color", await tokenColor(page, "ink-subtle"));
    }
  });

  test("keyboard focus draws a 2px Ink ring, a click doesn't", async ({ page }) => {
    await openFixture(page, "IconButton");
    const { button } = parts(page, ids.enabled);
    await page.keyboard.press("Tab");
    await expect(button).toBeFocused();
    await expectFocusRing(button);
    await button.blur();
    await button.click();
    await expect(button).toBeFocused();
    await expect(button).toHaveCSS("outline-style", "none");
  });

  // A state changes few pixels, so the default tolerance, a share of the
  // fixture, would miss it.
  const STATE = { maxDiffPixels: 20 };

  for (const id of Object.values(ids)) {
    test(`${id} looks right at rest`, async ({ page }) => {
      await openFixture(page, "IconButton");
      await expect(parts(page, id).region).toHaveScreenshot(`${id}.png`, STATE);
    });
  }

  for (const id of [ids.enabled, ids.large]) {
    test(`${id} brightens to Ink and looks right hovered`, async ({ page }, testInfo) => {
      test.skip(isMobile(testInfo), "touch devices have no hover");
      await openFixture(page, "IconButton");
      const { region, button } = parts(page, id);
      await button.hover();
      await expect(button).toHaveCSS("color", await tokenColor(page, "ink"));
      await expect(button).toHaveCSS("cursor", "pointer");
      await expect(region).toHaveScreenshot(`${id}-hover.png`, STATE);
    });

    test(`${id} looks right keyboard-focused`, async ({ page }) => {
      await openFixture(page, "IconButton");
      const { region, button } = parts(page, id);
      // Focus from script counts as keyboard focus until the mouse is used.
      await button.focus();
      await expect(region).toHaveScreenshot(`${id}-focus.png`, STATE);
    });
  }

  for (const id of [ids.disabled, ids.largeDisabled]) {
    test(`${id} doesn't react to hover`, async ({ page }, testInfo) => {
      test.skip(isMobile(testInfo), "touch devices have no hover");
      await openFixture(page, "IconButton");
      const { region, button } = parts(page, id);
      await button.hover();
      await expect(button).toHaveCSS("cursor", "not-allowed");
      // The resting screenshot: nothing may change.
      await expect(region).toHaveScreenshot(`${id}.png`, STATE);
    });
  }

  test("fixtures page has no axe violations", AXE, async ({ page }, testInfo) => {
    await expectFixtureHasNoNewAxeViolations(page, testInfo, "IconButton");
  });
});

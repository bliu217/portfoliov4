import { test, expect, type Page } from "@playwright/test";
import {
  AXE,
  expectFixtureHasNoNewAxeViolations,
  expectNoNewAxeViolations,
} from "@e2e/axe-ratchet";
import {
  expectFocusRing,
  fixture,
  openFixture,
  settle,
  tokenColor,
  TRANSITIONS,
  transitionOf,
} from "@e2e/helpers";
import { ids } from "./Lightbox.fixtures";

const NAMES = { [ids.large]: "Balance poster", [ids.small]: "Small logo" } as const;

/** Fixture `id`'s opener, its count of closes, and its lightbox's parts. */
function parts(page: Page, id: keyof typeof NAMES) {
  const region = fixture(page, id);
  const dialog = region.getByRole("dialog", { name: NAMES[id] });
  return {
    opener: region.getByRole("button", { name: `Enlarge ${NAMES[id]}` }),
    closes: region.getByRole("status", { name: "Closes" }),
    dialog,
    image: dialog.getByRole("img", { name: NAMES[id] }),
    close: dialog.getByRole("button", { name: "Close" }),
  };
}

/** Every way to close it. */
const WAYS_OUT: Record<string, (page: Page) => Promise<void>> = {
  Escape: (page) => page.keyboard.press("Escape"),
  "Enter on Close": (page) => page.keyboard.press("Enter"),
  "a click on Close": (page) => page.getByRole("button", { name: "Close" }).click(),
  "a click on the scrim": (page) => page.mouse.click(5, 5),
};

test.describe("Lightbox", () => {
  test("shows nothing until it is opened", async ({ page }) => {
    await openFixture(page, "Lightbox");
    await expect(page.getByRole("dialog")).toHaveCount(0);
    await expect(page.getByRole("img", { name: NAMES.large })).toHaveCount(0);
  });

  for (const id of Object.values(ids)) {
    test(`${id}: is a dialog named by its image, centered and within 90% of the screen`, async ({ page }) => {
      await openFixture(page, "Lightbox");
      const { opener, dialog, image } = parts(page, id);
      await opener.click();
      await expect(dialog).toBeVisible();
      await settle(page);
      const box = (await image.boundingBox())!;
      const { width, height } = page.viewportSize()!;
      expect(box.width).toBeLessThanOrEqual(width * 0.9 + 1);
      expect(box.height).toBeLessThanOrEqual(height * 0.9 + 1);
      expect(Math.abs(box.x + box.width / 2 - width / 2)).toBeLessThanOrEqual(1);
      expect(Math.abs(box.y + box.height / 2 - height / 2)).toBeLessThanOrEqual(1);
    });
  }

  test("lies over the Scrim", async ({ page }) => {
    await openFixture(page, "Lightbox");
    const { opener, dialog } = parts(page, ids.large);
    await opener.click();
    const backdrop = await dialog.evaluate(
      (el) => getComputedStyle(el, "::backdrop").backgroundColor,
    );
    expect(backdrop).toBe(await tokenColor(page, "scrim"));
  });

  for (const [name, leave] of Object.entries(WAYS_OUT)) {
    test(`${name} closes it, returns the focus, and it opens again`, async ({ page }) => {
      await openFixture(page, "Lightbox");
      const { opener, closes, dialog, close } = parts(page, ids.large);
      for (const count of ["1", "2"]) {
        await opener.focus();
        await page.keyboard.press("Enter");
        await expect(close).toBeFocused();
        await leave(page);
        await expect(dialog).toBeHidden();
        await expect(opener).toBeFocused();
        await expect(closes).toHaveText(count);
      }
    });
  }

  test("Tab and Shift+Tab stay on Close, also after a click on the image", async ({ page }) => {
    await openFixture(page, "Lightbox");
    const { opener, dialog, image, close } = parts(page, ids.large);
    await opener.click();
    for (const key of ["Tab", "Tab", "Shift+Tab", "Shift+Tab"]) {
      await page.keyboard.press(key);
      await expect(close).toBeFocused();
    }
    await expectFocusRing(close);
    for (const key of ["Tab", "Shift+Tab"]) {
      await image.click();
      await expect(dialog).toBeVisible();
      await expect(close).not.toBeFocused();
      await page.keyboard.press(key);
      await expect(close).toBeFocused();
    }
  });

  test("lets go of Tab once closed", async ({ page }) => {
    await openFixture(page, "Lightbox");
    const { opener } = parts(page, ids.large);
    await opener.click();
    await page.keyboard.press("Escape");
    await expect(opener).toBeFocused();
    await page.keyboard.press("Tab");
    await expect(parts(page, ids.small).opener).toBeFocused();
  });

  test("the image fades in at the base duration", async ({ page }) => {
    await openFixture(page, "Lightbox");
    const { opener, image } = parts(page, ids.large);
    await opener.click();
    await expect(image).toHaveCSS("opacity", "1");
    expect(await transitionOf(image, "opacity")).toEqual(TRANSITIONS.base);
  });

  for (const id of Object.values(ids)) {
    test(`${id} looks right open`, async ({ page }) => {
      await openFixture(page, "Lightbox");
      const { opener, image } = parts(page, id);
      await opener.click();
      await settle(page);
      await expect(image).toHaveCSS("opacity", "1");
      // The whole screen: the lightbox covers it.
      await expect(page).toHaveScreenshot(`${id}.png`);
    });
  }

  test("Close looks right keyboard-focused", async ({ page }) => {
    await openFixture(page, "Lightbox");
    const { opener, image, close } = parts(page, ids.small);
    await opener.focus();
    await page.keyboard.press("Enter");
    await settle(page);
    await expect(image).toHaveCSS("opacity", "1");
    await expectFocusRing(close);
    // The ring is few pixels, so the default tolerance, a share of the screen,
    // would miss it.
    await expect(page).toHaveScreenshot("small-focus.png", { maxDiffPixels: 20 });
  });

  test("fixtures page has no axe violations", AXE, async ({ page }, testInfo) => {
    await expectFixtureHasNoNewAxeViolations(page, testInfo, "Lightbox");
  });

  test("has no axe violations open", AXE, async ({ page }, testInfo) => {
    await openFixture(page, "Lightbox", { frozen: false });
    const { opener, image } = parts(page, ids.large);
    await opener.click();
    await settle(page);
    await expect(image).toHaveCSS("opacity", "1");
    await expectNoNewAxeViolations(page, testInfo, "fixtures", "Lightbox-open");
  });
});

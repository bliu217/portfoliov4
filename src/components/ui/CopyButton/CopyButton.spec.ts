import { test, expect, type Page } from "@playwright/test";
import { AXE, expectFixtureHasNoNewAxeViolations } from "@e2e/axe-ratchet";
import {
  axeScan,
  expectFocusRing,
  fixture,
  isMobile,
  openFixture,
  readClipboard,
  tokenColor,
  TRANSITIONS,
} from "@e2e/helpers";
import { ids, VALUE } from "./CopyButton.fixtures";

const COPIED = "Copied to clipboard!";
/** How long the button says so, written out so a wrong value fails the spec. */
const COPIED_MS = 2000;
/** How long the tooltip then takes to fade out. */
const FADE_MS = parseFloat(TRANSITIONS.base.duration) * 1000;

/** The parts of the fixture's CopyButton. */
function parts(page: Page) {
  const region = fixture(page, ids.copy);
  return {
    region,
    button: region.getByRole("button"),
    // Hidden tooltips have no role to find them by.
    tooltip: region.getByRole("tooltip", { includeHidden: true }),
    announcement: region.getByRole("status"),
  };
}

test.describe("CopyButton", () => {
  test.beforeEach(async ({ context }) => {
    await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  });

  test("is a button named by its label, which its tooltip shows", async ({ page }) => {
    await openFixture(page, "CopyButton");
    const { button, tooltip, announcement } = parts(page);
    await expect(button).toHaveAccessibleName("Email");
    await expect(button.locator("svg")).toHaveAttribute("aria-hidden", "true");
    await expect(tooltip).toHaveText("Email");
    await expect(tooltip).toBeHidden();
    await expect(announcement).toBeEmpty();
  });

  for (const key of ["Enter", "Space"]) {
    test(`${key} copies the value`, async ({ page }) => {
      await openFixture(page, "CopyButton");
      await page.keyboard.press("Tab");
      await expect(parts(page).button).toBeFocused();
      await page.keyboard.press(key);
      await expect.poll(() => readClipboard(page)).toBe(VALUE);
      await expect(parts(page).tooltip).toHaveText(COPIED);
    });
  }

  test("a click copies the value, shows it for 2s and announces it politely", async ({ page }) => {
    await openFixture(page, "CopyButton");
    const { button, tooltip, announcement } = parts(page);
    // In the page before it has anything to say, or it wouldn't be read out.
    await expect(announcement).toBeAttached();
    await button.click();
    await expect.poll(() => readClipboard(page)).toBe(VALUE);
    await expect(announcement).toHaveText(COPIED);
    await expect(button).toHaveAccessibleName("Email");
    // The announcement says it already; a description would be read out as well.
    await expect(button).toHaveAccessibleDescription("");
    // Shown on its own account: touch has no hover, and a mouse may move on.
    await page.mouse.move(0, 0);
    await expect(tooltip).toHaveText(COPIED);
    await expect(tooltip).toBeVisible();
    await expect(tooltip).toHaveCSS("opacity", "1");

    // The page's clock is frozen, so its timers only run when told to.
    await page.clock.runFor(COPIED_MS - 1);
    await expect(announcement).toHaveText(COPIED);
    await expect(tooltip).toBeVisible();
    await page.clock.runFor(1);
    await expect(announcement).toBeEmpty();
    await expect(tooltip).toBeHidden();
    // It fades out saying what it said, rather than flashing the label.
    await page.clock.runFor(FADE_MS - 1);
    await expect(tooltip).toHaveText(COPIED);
    await page.clock.runFor(1);
    await expect(tooltip).toHaveText("Email");
  });

  test("copying again starts the 2s over", async ({ page }) => {
    await openFixture(page, "CopyButton");
    const { button, tooltip, announcement } = parts(page);
    await button.click();
    await expect(announcement).toHaveText(COPIED);
    await page.clock.runFor(1500);
    await page.evaluate(() => navigator.clipboard.writeText("something else"));
    await button.click();
    await expect.poll(() => readClipboard(page)).toBe(VALUE);
    await page.clock.runFor(COPIED_MS - 1);
    await expect(announcement).toHaveText(COPIED);
    await expect(tooltip).toHaveText(COPIED);
    await page.clock.runFor(1);
    await expect(announcement).toBeEmpty();
  });

  test("copying again while the tooltip fades out brings it back for 2s", async ({ page }) => {
    await openFixture(page, "CopyButton");
    const { button, tooltip, announcement } = parts(page);
    await button.click();
    await expect(announcement).toHaveText(COPIED);
    await page.clock.runFor(COPIED_MS + 1);
    await expect(announcement).toBeEmpty();
    await button.click();
    await expect(announcement).toHaveText(COPIED);
    // The first copy's timer must not put the label back early.
    await page.clock.runFor(COPIED_MS - 1);
    await expect(announcement).toHaveText(COPIED);
    await expect(tooltip).toHaveText(COPIED);
  });

  test("copying again within the 2s announces it again", async ({ page }) => {
    await openFixture(page, "CopyButton");
    const { button, announcement } = parts(page);
    await button.click();
    await expect(announcement).toHaveText(COPIED);
    // Screen readers only read a live region when its content changes.
    const changes = await announcement.evaluateHandle((region) => {
      const texts: (string | null)[] = [];
      new MutationObserver(() => texts.push(region.textContent)).observe(region, {
        childList: true,
        characterData: true,
        subtree: true,
      });
      return texts;
    });
    await button.click();
    await expect.poll(() => changes.jsonValue()).toEqual([COPIED]);
  });

  const FAILURES = {
    // What browsers reject with when the page may not write to the clipboard.
    "the browser refuses": () => {
      navigator.clipboard.writeText = async () => {
        throw new DOMException("Write permission denied.", "NotAllowedError");
      };
    },
    // Browsers leave it out on pages not served over HTTPS.
    "there is no clipboard": () => {
      Object.defineProperty(navigator, "clipboard", { value: undefined });
    },
  };

  for (const [reason, breakClipboard] of Object.entries(FAILURES)) {
    test(`claims nothing and throws nothing when ${reason}`, async ({ page }) => {
      const errors: string[] = [];
      page.on("pageerror", (error) => errors.push(error.message));
      await openFixture(page, "CopyButton");
      const { button, tooltip, announcement } = parts(page);
      await page.evaluate(breakClipboard);
      await button.click();
      // By the next task, a rejection nobody caught has been reported.
      await page.evaluate(() => {
        const { port1, port2 } = new MessageChannel();
        return new Promise((resolve) => {
          port1.onmessage = resolve;
          port2.postMessage(null);
        });
      });
      await expect(tooltip).toHaveText("Email");
      await expect(announcement).toBeEmpty();
      expect(errors).toEqual([]);
    });
  }

  test("keyboard focus shows the tooltip and a 2px Ink ring", async ({ page }) => {
    await openFixture(page, "CopyButton");
    const { button, tooltip } = parts(page);
    await page.keyboard.press("Tab");
    await expect(button).toBeFocused();
    await expectFocusRing(button);
    await expect(tooltip).toBeVisible();
  });

  test("fixtures page has no axe violations", AXE, async ({ page }, testInfo) => {
    await expectFixtureHasNoNewAxeViolations(page, testInfo, "CopyButton");
  });

  test("has no axe violations once copied", AXE, async ({ page }) => {
    // axe needs a running clock, so hold only the 2s timer: a slow scan would outlast it.
    await page.addInitScript((held) => {
      const { setTimeout } = window;
      window.setTimeout = ((run: () => void, ms?: number) =>
        ms === held ? 0 : setTimeout(run, ms)) as typeof window.setTimeout;
    }, COPIED_MS);
    await openFixture(page, "CopyButton", { frozen: false });
    const { button, tooltip, announcement } = parts(page);
    await button.click();
    await expect(announcement).toHaveText(COPIED);
    // Half-faded text has less contrast than it settles at.
    await expect(tooltip).toHaveCSS("opacity", "1");
    expect(await axeScan(page)).toEqual([]);
  });

  // A tooltip covers too few pixels for the default tolerance, a share of the fixture.
  const STATE = { maxDiffPixels: 20 };

  test("looks right at rest", async ({ page }) => {
    await openFixture(page, "CopyButton");
    await expect(parts(page).region).toHaveScreenshot("copy.png", STATE);
  });

  test("looks right on keyboard focus", async ({ page }) => {
    await openFixture(page, "CopyButton");
    await page.keyboard.press("Tab");
    await expect(parts(page).region).toHaveScreenshot("copy-focus.png", STATE);
  });

  test("brightens to Ink and looks right on hover", async ({ page }, testInfo) => {
    test.skip(isMobile(testInfo), "touch devices have no hover");
    await openFixture(page, "CopyButton");
    const { region, button } = parts(page);
    await button.hover();
    await expect(button).toHaveCSS("color", await tokenColor(page, "ink"));
    await expect(region).toHaveScreenshot("copy-hover.png", STATE);
  });

  test("looks right once copied", async ({ page }) => {
    await openFixture(page, "CopyButton");
    const { region, button, announcement } = parts(page);
    await button.click();
    await page.mouse.move(0, 0);
    await expect(announcement).toHaveText(COPIED);
    await expect(region).toHaveScreenshot("copy-copied.png", STATE);
  });
});

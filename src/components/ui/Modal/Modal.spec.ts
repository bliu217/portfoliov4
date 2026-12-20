import { test, expect, type Page } from "@playwright/test";
import {
  AXE,
  expectFixtureHasNoNewAxeViolations,
  expectNoNewAxeViolations,
} from "@e2e/axe-ratchet";
import {
  expectFocusRing,
  expectTabStaysOn,
  fixture,
  isMobile,
  openFixture,
  RADIUS,
  tokenColor,
} from "@e2e/helpers";
import { ids, names } from "./Modal.fixtures";

/** Fixture `id`'s opener, its count of closes, and its modal's parts. */
function parts(page: Page, id: keyof typeof names) {
  const region = fixture(page, id);
  const dialog = region.getByRole("dialog", { name: names[id], exact: true });
  return {
    opener: region.getByRole("button", { name: `Open ${names[id]}` }),
    closes: region.getByRole("status", { name: "Closes" }),
    dialog,
    /** The panel variant's panel: the dialog itself also covers the scrim around it. */
    panel: dialog.locator("> div"),
    close: dialog.getByRole("button", { name: "Close" }),
    control: (name: string) => dialog.getByRole("button", { name, exact: true }),
  };
}

const WAYS_OUT: Record<string, (page: Page) => Promise<void>> = {
  Escape: (page) => page.keyboard.press("Escape"),
  "Enter on Close": (page) => page.keyboard.press("Enter"),
  "a click on Close": (page) => page.getByRole("button", { name: "Close" }).click(),
  // Inside the panel's 16px margin, which belongs to the dialog's own box.
  "a click on the scrim": (page) => page.mouse.click(5, 5),
};

test.describe("Modal", () => {
  test("shows nothing until it is opened", async ({ page }) => {
    await openFixture(page, "Modal");
    await expect(page.getByRole("dialog")).toHaveCount(0);
    await expect(page.getByText("Header")).toHaveCount(0);
  });

  test("panel: is centered, and at most 928px by 90% of the screen, or 16px from its edges on mobile", async ({
    page,
  }, testInfo) => {
    await openFixture(page, "Modal");
    const { opener, panel } = parts(page, ids.panel);
    await opener.click();
    const box = (await panel.boundingBox())!;
    const screen = page.viewportSize()!;
    if (isMobile(testInfo)) {
      expect(box).toEqual({ x: 16, y: 16, width: screen.width - 32, height: screen.height - 32 });
    } else {
      expect(box.width).toBe(928);
      expect(box.height).toBeCloseTo(screen.height * 0.9, 0);
      expect(box.x + box.width / 2).toBeCloseTo(screen.width / 2, 0);
      expect(box.y + box.height / 2).toBeCloseTo(screen.height / 2, 0);
    }
    await expect(panel).toHaveCSS("background-color", await tokenColor(page, "surface-overlay"));
    await expect(panel).toHaveCSS("border-radius", RADIUS.tile);
  });

  test("panel: is only as tall as its content, and still centered", async ({ page }) => {
    await openFixture(page, "Modal");
    const { opener, panel } = parts(page, ids.shortPanel);
    await opener.click();
    const box = (await panel.boundingBox())!;
    expect(box.height).toBeLessThan(120);
    expect(box.y + box.height / 2).toBeCloseTo(page.viewportSize()!.height / 2, 0);
  });

  for (const [id, inset] of [
    [ids.panel, 24],
    [ids.media, 8],
  ] as const) {
    test(`${id}: Close sits ${inset}px from the top-right corner`, async ({ page }) => {
      await openFixture(page, "Modal");
      const { opener, dialog, panel, close } = parts(page, id);
      await opener.click();
      const box = (await (id === ids.media ? dialog : panel).boundingBox())!;
      const button = (await close.boundingBox())!;
      expect(box.x + box.width - (button.x + button.width)).toBeCloseTo(inset, 0);
      expect(button.y - box.y).toBeCloseTo(inset, 0);
    });
  }

  test("lies over the Scrim", async ({ page }) => {
    await openFixture(page, "Modal");
    const { opener, dialog } = parts(page, ids.panel);
    await opener.click();
    const backdrop = await dialog.evaluate(
      (el) => getComputedStyle(el, "::backdrop").backgroundColor,
    );
    expect(backdrop).toBe(await tokenColor(page, "scrim"));
  });

  for (const [name, leave] of Object.entries(WAYS_OUT)) {
    test(`${name} closes it, returns the focus, and it opens again`, async ({ page }) => {
      await openFixture(page, "Modal");
      const { opener, closes, dialog, close } = parts(page, ids.panel);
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

  test("a click on the panel, or a drag off it, doesn't close it", async ({ page }) => {
    await openFixture(page, "Modal");
    const { opener, dialog, panel, closes } = parts(page, ids.panel);
    await opener.click();
    const box = (await panel.boundingBox())!;
    const inside = { x: box.x + box.width / 2, y: box.y + 10 };
    await page.mouse.click(inside.x, inside.y);
    await page.mouse.move(inside.x, inside.y);
    await page.mouse.down();
    await page.mouse.move(5, 5, { steps: 5 });
    await page.mouse.up();
    await expect(dialog).toBeVisible();
    await expect(closes).toHaveText("0");
  });

  test("Tab and Shift+Tab go around its controls and never leave it", async ({ page }) => {
    await openFixture(page, "Modal");
    const { opener, close, control } = parts(page, ids.panel);
    await opener.click();
    await expect(close).toBeFocused();
    const around = [control("First"), control("Second"), close];
    for (const stop of [...around, ...around]) {
      await page.keyboard.press("Tab");
      await expect(stop).toBeFocused();
    }
    await expectFocusRing(close);
    for (const stop of [control("Second"), control("First"), close, control("Second")]) {
      await page.keyboard.press("Shift+Tab");
      await expect(stop).toBeFocused();
    }
  });

  test("after a click on its text, Tab still goes to its controls", async ({ page }) => {
    await openFixture(page, "Modal");
    const { opener, dialog, close, control } = parts(page, ids.panel);
    await opener.click();
    for (const [key, stop] of [
      ["Tab", control("First")],
      ["Shift+Tab", close],
    ] as const) {
      await dialog.getByText("Header").click();
      await page.keyboard.press(key);
      await expect(stop).toBeFocused();
    }
  });

  test("with no control but Close, Tab stays on it", async ({ page }) => {
    await openFixture(page, "Modal");
    const { opener, close } = parts(page, ids.shortPanel);
    await opener.click();
    await expectTabStaysOn(close);
  });

  test("fixtures page has no axe violations", AXE, async ({ page }, testInfo) => {
    await expectFixtureHasNoNewAxeViolations(page, testInfo, "Modal");
  });

  test("has no axe violations open", AXE, async ({ page }, testInfo) => {
    await openFixture(page, "Modal", { frozen: false });
    await parts(page, ids.panel).opener.click();
    await expectNoNewAxeViolations(page, testInfo, "fixtures", "Modal-open");
  });

  for (const id of Object.values(ids)) {
    test(`${id} looks right open`, async ({ page }) => {
      await openFixture(page, "Modal");
      const { opener, dialog } = parts(page, id);
      await opener.click();
      await expect(dialog).toBeVisible();
      await expect(page).toHaveScreenshot(`${id}.png`);
    });
  }
});

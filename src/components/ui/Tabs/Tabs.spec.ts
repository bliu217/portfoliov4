import { test, expect, type Page } from "@playwright/test";
import { AXE, expectFixtureHasNoNewAxeViolations } from "@e2e/axe-ratchet";
import {
  fixture,
  isMobile,
  openFixture,
  tokenColor,
  TRANSITIONS,
  transitionOf,
} from "@e2e/helpers";
import { ids } from "./Tabs.fixtures";

const SIZES = [ids.small, ids.large];

/** The parts of one fixture's Tabs. */
function parts(page: Page, id: string) {
  const root = fixture(page, id);
  return {
    root,
    tab: (name: string) => root.getByRole("tab", { name, exact: true }),
    panel: root.getByRole("tabpanel"),
  };
}

test.describe("Tabs", () => {
  for (const id of SIZES) {
    test(`${id}: a named tablist opens on its first tab`, async ({ page }) => {
      await openFixture(page, "Tabs");
      const { root, tab, panel } = parts(page, id);
      const name = id === ids.small ? "Small example" : "Large example";
      await expect(root.getByRole("tablist", { name })).toBeVisible();
      await expect(tab("Overview")).toHaveAttribute("aria-selected", "true");
      await expect(tab("Process")).toHaveAttribute("aria-selected", "false");
      await expect(panel).toHaveAccessibleName("Overview");
      await expect(panel).toHaveText("What the project is.");
    });

    test(`${id}: clicking a tab shows only its panel`, async ({ page }) => {
      await openFixture(page, "Tabs");
      const { tab, panel } = parts(page, id);
      await tab("Process").click();
      await expect(tab("Process")).toHaveAttribute("aria-selected", "true");
      await expect(tab("Overview")).toHaveAttribute("aria-selected", "false");
      await expect(panel).toHaveAccessibleName("Process");
      await expect(panel).toHaveText("How it was made.");
    });

    test(`${id}: active is Ink, inactive Ink Muted, changing at the fast duration`, async ({ page }) => {
      await openFixture(page, "Tabs");
      const { tab } = parts(page, id);
      await expect(tab("Overview")).toHaveCSS("color", await tokenColor(page, "ink"));
      await expect(tab("Process")).toHaveCSS("color", await tokenColor(page, "ink-muted"));
      expect(await transitionOf(tab("Process"), "color")).toEqual(TRANSITIONS.fast);
    });

    test(`${id}: keyboard focus draws a 2px Ink ring, a click doesn't`, async ({ page }) => {
      await openFixture(page, "Tabs");
      const { tab } = parts(page, id);
      await tab("Overview").click();
      await expect(tab("Overview")).toHaveCSS("outline-style", "none");
      await page.keyboard.press("ArrowRight");
      await expect(tab("Process")).toBeFocused();
      await expect(tab("Process")).toHaveCSS("outline-style", "solid");
      await expect(tab("Process")).toHaveCSS("outline-width", "2px");
      await expect(tab("Process")).toHaveCSS("outline-offset", "2px");
      await expect(tab("Process")).toHaveCSS("outline-color", await tokenColor(page, "ink"));
    });

    test(`${id}: every tab is at least 24px tall and wide to touch`, async ({ page }) => {
      await openFixture(page, "Tabs");
      for (const tab of await fixture(page, id).getByRole("tab").all()) {
        const box = await tab.boundingBox();
        expect(box!.height).toBeGreaterThanOrEqual(24);
        expect(box!.width).toBeGreaterThanOrEqual(24);
      }
    });

    // The rest of the fixture is blank, so a ring or color change is few pixels.
    const STATE = { maxDiffPixels: 20 };

    test(`${id} looks right`, async ({ page }) => {
      await openFixture(page, "Tabs");
      await expect(fixture(page, id)).toHaveScreenshot(`${id}.png`, STATE);
    });

    test(`${id} looks right with the second tab active`, async ({ page }) => {
      await openFixture(page, "Tabs");
      const { root, tab } = parts(page, id);
      await tab("Process").click();
      // Off the tab, so that it isn't also hovered.
      await page.mouse.move(0, 0);
      await expect(root).toHaveScreenshot(`${id}-second-active.png`, STATE);
    });

    test(`${id} brightens to Ink and looks right hovered`, async ({ page }, testInfo) => {
      test.skip(isMobile(testInfo), "touch devices have no hover");
      await openFixture(page, "Tabs");
      const { root, tab } = parts(page, id);
      await tab("Process").hover();
      await expect(tab("Process")).toHaveCSS("color", await tokenColor(page, "ink"));
      await expect(root).toHaveScreenshot(`${id}-hover.png`, STATE);
    });

    test(`${id} looks right keyboard-focused`, async ({ page }) => {
      await openFixture(page, "Tabs");
      const { tab } = parts(page, id);
      await tab("Overview").focus();
      await page.keyboard.press("ArrowRight");
      await expect(tab("Process")).toBeFocused();
      // The page, not the fixture: the ring reaches outside the fixture's box.
      await expect(page).toHaveScreenshot(`${id}-focus.png`, STATE);
    });
  }

  test("sizes: sm is Label with a 16px gap, lg is Headline with a 48px gap, both at 500", async ({ page }, testInfo) => {
    await openFixture(page, "Tabs");
    const headline = isMobile(testInfo) ? "24px" : "32px";
    for (const [id, fontSize, gap] of [
      [ids.small, "14px", 16],
      [ids.large, headline, 48],
    ] as const) {
      const { tab } = parts(page, id);
      await expect(tab("Overview")).toHaveCSS("font-size", fontSize);
      await expect(tab("Overview")).toHaveCSS("font-weight", "500");
      const [first, second] = [await tab("Overview").boundingBox(), await tab("Process").boundingBox()];
      expect(second!.x - (first!.x + first!.width)).toBeCloseTo(gap, 0);
    }
  });

  test("arrow keys, Home and End move through the tabs and wrap around", async ({ page }) => {
    await openFixture(page, "Tabs");
    const { tab, panel } = parts(page, ids.small);
    await page.keyboard.press("Tab");
    await expect(tab("Overview")).toBeFocused();
    for (const [key, name] of [
      ["ArrowRight", "Process"],
      ["ArrowRight", "Result"],
      ["ArrowRight", "Overview"],
      ["ArrowLeft", "Result"],
      ["ArrowLeft", "Process"],
      ["Home", "Overview"],
      ["End", "Result"],
    ]) {
      await page.keyboard.press(key);
      await expect(tab(name), key).toBeFocused();
      await expect(tab(name), key).toHaveAttribute("aria-selected", "true");
      await expect(panel, key).toHaveAccessibleName(name);
    }
  });

  test("arrow keys with a modifier stay the browser's", async ({ page }) => {
    await openFixture(page, "Tabs");
    const { tab } = parts(page, ids.small);
    await tab("Overview").focus();
    await page.keyboard.press("Control+ArrowRight");
    await expect(tab("Overview")).toBeFocused();
    await expect(tab("Overview")).toHaveAttribute("aria-selected", "true");
  });

  test("the tablist is one Tab stop: the active tab, then the panel's content", async ({ page }) => {
    await openFixture(page, "Tabs");
    const { root, tab } = parts(page, ids.small);
    await tab("Result").click();
    await page.keyboard.press("Tab");
    await expect(root.getByRole("button", { name: "Read more" })).toBeFocused();
    await page.keyboard.press("Shift+Tab");
    await expect(tab("Result")).toBeFocused();
  });

  test("each Tabs keeps its own selection", async ({ page }) => {
    await openFixture(page, "Tabs");
    await parts(page, ids.small).tab("Process").click();
    await expect(parts(page, ids.large).panel).toHaveAccessibleName("Overview");
  });

  test("fixtures page has no axe violations", AXE, async ({ page }, testInfo) => {
    await expectFixtureHasNoNewAxeViolations(page, testInfo, "Tabs");
  });
});

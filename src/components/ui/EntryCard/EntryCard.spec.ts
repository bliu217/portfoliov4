import { test, expect, type Page } from "@playwright/test";
import {
  AXE,
  expectFixtureHasNoNewAxeViolations,
  expectNoNewAxeViolations,
} from "@e2e/axe-ratchet";
import {
  expectFocusRing,
  fixture,
  isMobile,
  openFixture,
  settle,
  tokenColor,
  TRANSITIONS,
  transitionOf,
} from "@e2e/helpers";
import { fullEntry } from "@/fixtures/entries";
import { ids } from "./EntryCard.fixtures";

const NAME = "Software Developer, Co-op @ Acme";

function parts(page: Page) {
  const card = fixture(page, ids.withSubtitle);
  return {
    card,
    tile: card.locator(".bento-component"),
    button: card.getByRole("button", { name: NAME, exact: true }),
    icon: card.locator('svg[data-icon="up-right-and-down-left-from-center"]'),
    dialog: page.getByRole("dialog", { name: NAME, exact: true }),
  };
}

test.describe("EntryCard", () => {
  test("shows only the title and subtitle until it is opened", async ({ page }) => {
    await openFixture(page, "EntryCard");
    await expect(parts(page).card).toHaveText("Software DeveloperCo-op @ Acme");
    await expect(page.getByRole("dialog")).toHaveCount(0);
    await expect(
      fixture(page, ids.withoutSubtitle).getByRole("button", {
        name: "Teaching Assistant",
        exact: true,
      }),
    ).toBeVisible();
  });

  for (const [id, name] of [
    [ids.hackathon, "Bus Buddy, Hackathon: Acme Hacks 2025"],
    [ids.namedHackathon, "Bus Buddy, Acme Student Developer Club Hackathon"],
  ] as const) {
    test(`${id}: the button and dialog names say Hackathon once, and both headers show the icon`, async ({
      page,
    }) => {
      await openFixture(page, "EntryCard");
      const icon = 'svg[data-icon="people-group"]';
      await expect(fixture(page, id).locator(icon)).toBeVisible();
      await fixture(page, id).getByRole("button", { name, exact: true }).click();
      const dialog = page.getByRole("dialog", { name, exact: true });
      await expect(dialog.locator(icon)).toBeVisible();
    });
  }

  test("the whole tile is the button", async ({ page }) => {
    await openFixture(page, "EntryCard");
    const { tile, button } = parts(page);
    expect(await button.boundingBox()).toEqual(await tile.boundingBox());
    await expect(button).toHaveAttribute("aria-haspopup", "dialog");
  });

  test("a click opens the details, and Close returns the focus", async ({ page }) => {
    await openFixture(page, "EntryCard");
    const { button, dialog } = parts(page);
    await button.click({ position: { x: 5, y: 40 } });
    await expect(dialog).toBeVisible();
    await expect(dialog.getByText(fullEntry.description)).toBeVisible();
    await dialog.getByRole("button", { name: "Close" }).click();
    await expect(dialog).toBeHidden();
    await expect(button).toBeFocused();
  });

  test("opens, scrolls to its end and closes with the keyboard alone", async ({ page }) => {
    await openFixture(page, "EntryCard");
    const { button, dialog } = parts(page);
    await page.keyboard.press("Tab");
    await expect(button).toBeFocused();
    // Inside: the scroll columns it sits in clip at its edge.
    await expectFocusRing(button, { inset: true });
    await page.keyboard.press("Enter");
    await expect(dialog.getByRole("button", { name: "Close" })).toBeFocused();
    // Its first Disclosure is the next stop, and End scrolls the part it is in.
    await page.keyboard.press("Tab");
    await expect(dialog.locator("summary").first()).toBeFocused();
    await page.keyboard.press("End");
    await expect(dialog.locator("summary").filter({ hasText: "Lesson 12" })).toBeInViewport();
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(button).toBeFocused();
  });

  test("the expand icon brightens from Ink Muted to Ink on hover", async ({ page }, testInfo) => {
    await openFixture(page, "EntryCard");
    const { button, icon } = parts(page);
    await expect(icon).toHaveCSS("color", await tokenColor(page, "ink-muted"));
    expect(await transitionOf(icon, "color")).toEqual(TRANSITIONS.fast);
    test.skip(isMobile(testInfo), "touch devices have no hover");
    await button.hover();
    await expect(icon).toHaveCSS("color", await tokenColor(page, "ink"));
  });

  test("fixtures page has no axe violations", AXE, async ({ page }, testInfo) => {
    await expectFixtureHasNoNewAxeViolations(page, testInfo, "EntryCard");
  });

  test("has no axe violations open", AXE, async ({ page }, testInfo) => {
    await openFixture(page, "EntryCard", { frozen: false });
    await parts(page).button.click();
    await settle(page);
    await expectNoNewAxeViolations(page, testInfo, "fixtures", "EntryCard-open");
  });

  for (const id of Object.values(ids)) {
    test(`${id} looks right`, async ({ page }) => {
      await openFixture(page, "EntryCard");
      await expect(fixture(page, id)).toHaveScreenshot(`${id}.png`);
    });
  }

  test("open looks right", async ({ page }) => {
    await openFixture(page, "EntryCard");
    await parts(page).button.click();
    await settle(page);
    await expect(page).toHaveScreenshot("open.png");
  });

  // So few pixels change that the default tolerance would let a missing one pass.
  const STATE = { maxDiffPixels: 20 };

  test("hovered looks right", async ({ page }, testInfo) => {
    test.skip(isMobile(testInfo), "touch devices have no hover");
    await openFixture(page, "EntryCard");
    await parts(page).button.hover();
    await expect(parts(page).card).toHaveScreenshot("hover.png", STATE);
  });

  test("keyboard-focused looks right", async ({ page }) => {
    await openFixture(page, "EntryCard");
    await page.keyboard.press("Tab");
    await expect(parts(page).card).toHaveScreenshot("focus.png", STATE);
  });
});

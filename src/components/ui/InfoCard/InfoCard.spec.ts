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
import { ids } from "./InfoCard.fixtures";

/**
 * InfoCard's view switcher is still three plain buttons; real tab semantics
 * (role="tablist", aria-selected, arrow keys, focus ring) come with the Tabs
 * extraction (#10). Until then, buttons are found by role "button".
 */

/** Expected colors, resolved from the `--color-*` tokens on the open page. */
async function inks(page: Page) {
  return {
    INK: await tokenColor(page, "ink"),
    INK_MUTED: await tokenColor(page, "ink-muted"),
  };
}

test.describe("InfoCard", () => {
  test("shows title, subtitle and the description first", async ({ page }) => {
    await openFixture(page, "InfoCard");
    const card = fixture(page, ids.withSubtitle);
    await expect(card.getByText("Software Developer")).toBeVisible();
    await expect(card.getByText("UX Hub")).toBeVisible();
    await expect(card.getByText("Built internal tools for the design team.")).toBeVisible();
  });

  test("without a subtitle shows only the title", async ({ page }) => {
    await openFixture(page, "InfoCard");
    const card = fixture(page, ids.withoutSubtitle);
    await expect(card.getByText("Software Developer")).toBeVisible();
    await expect(card.getByText("UX Hub")).toHaveCount(0);
  });

  test("uses the type ramp: Title, Label tabs, Subtitle group headings", async ({ page }) => {
    await openFixture(page, "InfoCard");
    const card = fixture(page, ids.withSubtitle);
    const title = card.getByText("Software Developer");
    await expect(title).toHaveCSS("font-size", "24px");
    await expect(title).toHaveCSS("font-weight", "700");
    const tech = card.getByRole("button", { name: "Technologies" });
    await expect(tech).toHaveCSS("font-size", "14px");
    await tech.click();
    await expect(card.getByText("Languages", { exact: true })).toHaveCSS("font-size", "20px");
  });

  test("the thumbnail uses the media radius", async ({ page }) => {
    await openFixture(page, "InfoCard");
    const image = fixture(page, ids.withSubtitle).getByRole("img");
    await expect(image).toHaveCSS("border-radius", RADIUS.media);
  });

  test("active view is Ink, inactive views are Ink Muted", async ({ page }) => {
    await openFixture(page, "InfoCard");
    const { INK, INK_MUTED } = await inks(page);
    const card = fixture(page, ids.withSubtitle);
    const description = card.getByRole("button", { name: "Description" });
    const diary = card.getByRole("button", { name: "Learning Diary" });
    const tech = card.getByRole("button", { name: "Technologies" });

    for (const tab of [description, diary, tech]) await expect(tab).toHaveCSS("opacity", "1");
    await expect(description).toHaveCSS("color", INK);
    // Ink Muted, not Ink Subtle: 14px text on a screen-blended tile needs it
    // to clear AA (DESIGN.md › Colors).
    await expect(diary).toHaveCSS("color", INK_MUTED);
    await expect(tech).toHaveCSS("color", INK_MUTED);
  });

  test("view buttons change color at the fast duration", async ({ page }) => {
    await openFixture(page, "InfoCard");
    for (const tab of await fixture(page, ids.withSubtitle).getByRole("button").all()) {
      expect(await transitionOf(tab, "color")).toEqual(TRANSITIONS.fast);
    }
  });

  test("hovering an inactive view brightens it to Ink", async ({ page }, testInfo) => {
    // Tailwind's hover: only applies on devices that can hover.
    test.skip(isMobile(testInfo), "touch devices have no hover");
    await openFixture(page, "InfoCard");
    const { INK } = await inks(page);
    const diary = fixture(page, ids.withSubtitle).getByRole("button", { name: "Learning Diary" });
    await diary.hover();
    await expect(diary).toHaveCSS("color", INK);
  });

  test("switching views shows that view's content", async ({ page }) => {
    await openFixture(page, "InfoCard");
    const { INK, INK_MUTED } = await inks(page);
    const card = fixture(page, ids.withSubtitle);
    await card.getByRole("button", { name: "Learning Diary" }).click();
    await expect(card.getByText("How to ship small, reviewable changes.")).toBeVisible();
    await expect(card.getByRole("button", { name: "Learning Diary" })).toHaveCSS("color", INK);
    await expect(card.getByRole("button", { name: "Description" })).toHaveCSS("color", INK_MUTED);

    await card.getByRole("button", { name: "Technologies" }).click();
    await expect(card.getByText("Languages")).toBeVisible();
    // Technology lists are secondary text: Ink Muted.
    await expect(card.getByText("TypeScript • Java")).toHaveCSS("color", INK_MUTED);
  });

  test("view buttons are keyboard operable", async ({ page }) => {
    await openFixture(page, "InfoCard");
    const card = fixture(page, ids.withSubtitle);
    await card.getByRole("button", { name: "Learning Diary" }).focus();
    await page.keyboard.press("Enter");
    await expect(card.getByText("How to ship small, reviewable changes.")).toBeVisible();
  });

  test("fixtures page has no new axe violations", AXE, async ({ page }, testInfo) => {
    await expectFixtureHasNoNewAxeViolations(page, testInfo, "InfoCard");
  });

  for (const id of Object.values(ids)) {
    test(`${id} looks right`, async ({ page }) => {
      await openFixture(page, "InfoCard");
      await expect(fixture(page, id)).toHaveScreenshot(`${id}.png`);
    });
  }

  test("technologies view looks right", async ({ page }) => {
    await openFixture(page, "InfoCard");
    const card = fixture(page, ids.withSubtitle);
    await card.getByRole("button", { name: "Technologies" }).click();
    await expect(card).toHaveScreenshot("technologies-view.png");
  });
});

import { test, expect } from "@playwright/test";
import { axeViolations, fixture, openFixture } from "@e2e/helpers";
import { ids } from "./InfoCard.fixtures";

/**
 * InfoCard's view switcher is still three plain buttons; real tab semantics
 * (role="tablist", aria-selected, arrow keys, focus ring) come with the Tabs
 * extraction (#10). Until then, buttons are found by role "button".
 */

const INK = "rgb(248, 248, 248)";
const INK_SUBTLE = "rgba(248, 248, 248, 0.5)";
const INK_MUTED = "rgba(248, 248, 248, 0.7)";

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

  test("active view is Ink, inactive views are Ink Subtle (the 50% floor)", async ({ page }) => {
    await openFixture(page, "InfoCard");
    const card = fixture(page, ids.withSubtitle);
    const description = card.getByRole("button", { name: "Description" });
    const diary = card.getByRole("button", { name: "Learning Diary" });
    const tech = card.getByRole("button", { name: "Technologies" });

    for (const tab of [description, diary, tech]) await expect(tab).toHaveCSS("opacity", "1");
    await expect(description).toHaveCSS("color", INK);
    await expect(diary).toHaveCSS("color", INK_SUBTLE);
    await expect(tech).toHaveCSS("color", INK_SUBTLE);
  });

  test("hovering an inactive view brightens it to Ink", async ({ page }, testInfo) => {
    // Tailwind's hover: only applies on devices that can hover.
    test.skip(testInfo.project.name === "mobile", "touch devices have no hover");
    await openFixture(page, "InfoCard");
    const diary = fixture(page, ids.withSubtitle).getByRole("button", { name: "Learning Diary" });
    await diary.hover();
    await expect(diary).toHaveCSS("color", INK);
  });

  test("switching views shows that view's content", async ({ page }) => {
    await openFixture(page, "InfoCard");
    const card = fixture(page, ids.withSubtitle);
    await card.getByRole("button", { name: "Learning Diary" }).click();
    await expect(card.getByText("How to ship small, reviewable changes.")).toBeVisible();
    await expect(card.getByRole("button", { name: "Learning Diary" })).toHaveCSS("color", INK);
    await expect(card.getByRole("button", { name: "Description" })).toHaveCSS("color", INK_SUBTLE);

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

  test("fixtures page has no axe violations", async ({ page }) => {
    await openFixture(page, "InfoCard", { frozen: false });
    expect(await axeViolations(page)).toEqual([]);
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

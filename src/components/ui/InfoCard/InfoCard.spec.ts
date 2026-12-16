import { test, expect, type Locator, type Page } from "@playwright/test";
import {
  AXE,
  expectFixtureHasNoNewAxeViolations,
  expectNoNewAxeViolations,
} from "@e2e/axe-ratchet";
import {
  fixture,
  isMobile,
  openFixture,
  RADIUS,
  tokenColor,
  TRANSITIONS,
  transitionOf,
} from "@e2e/helpers";
import { card as copy, ids } from "./InfoCard.fixtures";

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

/** The text only each view shows, by its button's name. */
const VIEWS = {
  Description: copy.description,
  "Learning Diary": copy.learningPoints,
  Technologies: copy.technologies.languages.join(" • "),
} as const;

/** Expect `card` to show the `active` view's content and neither of the others'. */
async function expectOnlyView(card: Locator, active: keyof typeof VIEWS) {
  for (const [name, text] of Object.entries(VIEWS)) {
    await expect(card.getByText(text), name).toBeVisible({ visible: name === active });
  }
}

test.describe("InfoCard", () => {
  test("shows title, subtitle and the description first", async ({ page }) => {
    await openFixture(page, "InfoCard");
    const card = fixture(page, ids.withSubtitle);
    await expect(card.getByText("Software Developer")).toBeVisible();
    await expect(card.getByText("UX Hub")).toBeVisible();
    await expectOnlyView(card, "Description");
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

  test("switching views shows only that view's content and marks its button", async ({ page }) => {
    await openFixture(page, "InfoCard");
    const { INK, INK_MUTED } = await inks(page);
    const card = fixture(page, ids.withSubtitle);
    for (const name of ["Learning Diary", "Technologies", "Description"] as const) {
      await card.getByRole("button", { name }).click();
      await expectOnlyView(card, name);
      for (const other of Object.keys(VIEWS)) {
        const color = other === name ? INK : INK_MUTED;
        await expect(card.getByRole("button", { name: other })).toHaveCSS("color", color);
      }
    }
  });

  test("each card keeps its own view", async ({ page }) => {
    await openFixture(page, "InfoCard");
    await fixture(page, ids.withSubtitle).getByRole("button", { name: "Technologies" }).click();
    await expectOnlyView(fixture(page, ids.withSubtitle), "Technologies");
    await expectOnlyView(fixture(page, ids.withoutSubtitle), "Description");
  });

  test("technologies are grouped under capitalized names", async ({ page }) => {
    await openFixture(page, "InfoCard");
    const card = fixture(page, ids.withSubtitle);
    await card.getByRole("button", { name: "Technologies" }).click();
    const heading = await card.getByText("Languages", { exact: true }).boundingBox();
    const list = await card.getByText("TypeScript • Java", { exact: true }).boundingBox();
    expect(heading!.y + heading!.height).toBeLessThanOrEqual(list!.y);
    // Technology lists are secondary text: Ink Muted.
    const { INK_MUTED } = await inks(page);
    await expect(card.getByText("TypeScript • Java")).toHaveCSS("color", INK_MUTED);
    // A group of one has no separator.
    await expect(card.getByText("VS Code", { exact: true })).toBeVisible();
  });

  test("the thumbnail is an image named after the card", async ({ page }) => {
    await openFixture(page, "InfoCard");
    const image = fixture(page, ids.withSubtitle).getByRole("img", { name: "Software Developer" });
    await expect(image).toBeVisible();
  });

  test("a long view scrolls inside the card instead of stretching it", async ({ page }) => {
    await openFixture(page, "InfoCard");
    const card = fixture(page, ids.longContent);
    /** How far `text` ends below the card's bottom edge (negative: inside it). */
    const overshoot = (text: string) =>
      card.evaluate((el, wanted) => {
        const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
        while (walker.nextNode()) {
          const node = walker.currentNode;
          const start = node.textContent!.indexOf(wanted);
          if (start === -1) continue;
          const range = document.createRange();
          range.setStart(node, start);
          range.setEnd(node, start + wanted.length);
          return range.getBoundingClientRect().bottom - el.getBoundingClientRect().bottom;
        }
        throw new Error(`No text "${wanted}"`);
      }, text);

    expect(await overshoot("Project 1:")).toBeLessThan(0);
    expect(await overshoot("Project 12:")).toBeGreaterThan(0);
    // Chromium makes the scroll area itself a keyboard stop, after the buttons.
    await card.getByRole("button", { name: "Technologies" }).focus();
    await page.keyboard.press("Tab");
    await page.keyboard.press("End");
    await expect.poll(() => overshoot("Project 12:")).toBeLessThan(0);
  });

  test("view buttons are reached with Tab and pressed with Enter or Space", async ({ page }) => {
    await openFixture(page, "InfoCard");
    const card = fixture(page, ids.withSubtitle);
    const button = (name: keyof typeof VIEWS) => card.getByRole("button", { name });

    await page.keyboard.press("Tab");
    await expect(button("Description")).toBeFocused();
    await page.keyboard.press("Tab");
    await expect(button("Learning Diary")).toBeFocused();
    await page.keyboard.press("Enter");
    await expectOnlyView(card, "Learning Diary");
    await page.keyboard.press("Tab");
    await expect(button("Technologies")).toBeFocused();
    await page.keyboard.press("Space");
    await expectOnlyView(card, "Technologies");
  });

  test("a view button shows a focus outline only for keyboard focus", async ({ page }) => {
    await openFixture(page, "InfoCard");
    const card = fixture(page, ids.withSubtitle);
    const description = card.getByRole("button", { name: "Description" });
    const diary = card.getByRole("button", { name: "Learning Diary" });
    await description.click();
    await expect(description).toHaveCSS("outline-style", "none");
    await page.keyboard.press("Tab");
    await expect(diary).toBeFocused();
    // The browser's own ring today; DESIGN.md's 2px Ink ring comes with #10.
    await expect(diary).not.toHaveCSS("outline-style", "none");
  });

  test("fixtures page has no new axe violations", AXE, async ({ page }, testInfo) => {
    await expectFixtureHasNoNewAxeViolations(page, testInfo, "InfoCard");
  });

  for (const [name, scan] of [
    ["Learning Diary", "InfoCard-learning-diary"],
    ["Technologies", "InfoCard-technologies"],
  ] as const) {
    test(`${name} view has no new axe violations`, AXE, async ({ page }, testInfo) => {
      await openFixture(page, "InfoCard", { frozen: false });
      const { INK } = await inks(page);
      for (const id of Object.values(ids)) {
        const button = fixture(page, id).getByRole("button", { name });
        await button.click();
        await expect(button).toHaveCSS("color", INK);
      }
      await expectNoNewAxeViolations(page, testInfo, "fixtures", scan);
    });
  }

  for (const id of Object.values(ids)) {
    test(`${id} looks right`, async ({ page }) => {
      await openFixture(page, "InfoCard");
      await expect(fixture(page, id)).toHaveScreenshot(`${id}.png`);
    });
  }

  test("learning diary view looks right", async ({ page }) => {
    await openFixture(page, "InfoCard");
    const card = fixture(page, ids.withSubtitle);
    await card.getByRole("button", { name: "Learning Diary" }).click();
    await expect(card).toHaveScreenshot("learning-diary-view.png");
  });

  test("technologies view looks right", async ({ page }) => {
    await openFixture(page, "InfoCard");
    const card = fixture(page, ids.withSubtitle);
    await card.getByRole("button", { name: "Technologies" }).click();
    await expect(card).toHaveScreenshot("technologies-view.png");
  });

  // A changed text color or ring covers so few pixels that the default
  // tolerance, a share of the whole card, would let a missing one pass.
  const STATE = { maxDiffPixels: 20 };

  test("hovered view button looks right", async ({ page }, testInfo) => {
    test.skip(isMobile(testInfo), "touch devices have no hover");
    await openFixture(page, "InfoCard");
    const card = fixture(page, ids.withSubtitle);
    await card.getByRole("button", { name: "Learning Diary" }).hover();
    await expect(card).toHaveScreenshot("view-button-hover.png", STATE);
  });

  test("keyboard-focused view button looks right", async ({ page }) => {
    await openFixture(page, "InfoCard");
    const card = fixture(page, ids.withSubtitle);
    await card.getByRole("button", { name: "Description" }).focus();
    await page.keyboard.press("Tab");
    await expect(card.getByRole("button", { name: "Learning Diary" })).toBeFocused();
    await expect(card).toHaveScreenshot("view-button-focus.png", STATE);
  });
});

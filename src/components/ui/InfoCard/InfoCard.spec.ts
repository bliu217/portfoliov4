import { test, expect, type Locator, type Page } from "@playwright/test";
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
  RADIUS,
  tokenColor,
  TRANSITIONS,
  transitionOf,
  visibleFades,
} from "@e2e/helpers";
import { card as copy, ids } from "./InfoCard.fixtures";

/** Expected colors, resolved from the `--color-*` tokens on the open page. */
async function inks(page: Page) {
  return {
    INK: await tokenColor(page, "ink"),
    INK_MUTED: await tokenColor(page, "ink-muted"),
  };
}

/** The text only each view shows, by its tab's name. */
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

/** Scroll the long card's open view to `top` px, or to its end. */
async function scrollView(card: Locator, top: number | "end") {
  await card.getByRole("tabpanel").locator("[tabindex='0']").evaluate((el, to) => {
    el.scrollTop = to === "end" ? el.scrollHeight : to;
  }, top);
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
    const tech = card.getByRole("tab", { name: "Technologies" });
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
    const description = card.getByRole("tab", { name: "Description" });
    const diary = card.getByRole("tab", { name: "Learning Diary" });
    const tech = card.getByRole("tab", { name: "Technologies" });

    for (const tab of [description, diary, tech]) await expect(tab).toHaveCSS("opacity", "1");
    await expect(description).toHaveCSS("color", INK);
    // Ink Muted, not Ink Subtle: 14px text on a screen-blended tile needs it
    // to clear AA (DESIGN.md › Colors).
    await expect(diary).toHaveCSS("color", INK_MUTED);
    await expect(tech).toHaveCSS("color", INK_MUTED);
  });

  test("view tabs change color at the fast duration", async ({ page }) => {
    await openFixture(page, "InfoCard");
    for (const tab of await fixture(page, ids.withSubtitle).getByRole("tab").all()) {
      expect(await transitionOf(tab, "color")).toEqual(TRANSITIONS.fast);
    }
  });

  test("hovering an inactive view brightens it to Ink", async ({ page }, testInfo) => {
    // Tailwind's hover: only applies on devices that can hover.
    test.skip(isMobile(testInfo), "touch devices have no hover");
    await openFixture(page, "InfoCard");
    const { INK } = await inks(page);
    const diary = fixture(page, ids.withSubtitle).getByRole("tab", { name: "Learning Diary" });
    await diary.hover();
    await expect(diary).toHaveCSS("color", INK);
  });

  test("switching views shows only that view's content and marks its tab", async ({ page }) => {
    await openFixture(page, "InfoCard");
    const { INK, INK_MUTED } = await inks(page);
    const card = fixture(page, ids.withSubtitle);
    for (const name of ["Learning Diary", "Technologies", "Description"] as const) {
      await card.getByRole("tab", { name }).click();
      await expectOnlyView(card, name);
      for (const other of Object.keys(VIEWS)) {
        const color = other === name ? INK : INK_MUTED;
        await expect(card.getByRole("tab", { name: other })).toHaveCSS("color", color);
      }
    }
  });

  test("each card keeps its own view", async ({ page }) => {
    await openFixture(page, "InfoCard");
    await fixture(page, ids.withSubtitle).getByRole("tab", { name: "Technologies" }).click();
    await expectOnlyView(fixture(page, ids.withSubtitle), "Technologies");
    await expectOnlyView(fixture(page, ids.withoutSubtitle), "Description");
  });

  test("technologies are grouped under capitalized names", async ({ page }) => {
    await openFixture(page, "InfoCard");
    const card = fixture(page, ids.withSubtitle);
    await card.getByRole("tab", { name: "Technologies" }).click();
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
    // The scroll area is a keyboard stop, after the tabs. The card sets it
    // (tabindex), because not every browser makes one by itself.
    await card.getByRole("tab", { name: "Description" }).focus();
    await page.keyboard.press("Tab");
    const stop = card.getByRole("tabpanel").locator("[tabindex='0']");
    await expect(stop).toBeFocused();
    await expectFocusRing(stop);
    await page.keyboard.press("End");
    await expect.poll(() => overshoot("Project 12:")).toBeLessThan(0);
  });

  test("a view that fits is not a keyboard stop", async ({ page }) => {
    await openFixture(page, "InfoCard");
    for (const id of [ids.withSubtitle, ids.withoutSubtitle]) {
      const card = fixture(page, id);
      for (const name of Object.keys(VIEWS)) {
        await card.getByRole("tab", { name }).click();
        await expect(card.getByRole("tabpanel", { name })).toBeVisible();
        await expect(card.getByRole("tabpanel").locator("[tabindex]")).toHaveCount(0);
      }
    }
  });

  test("a long view fades the edges with more text: bottom, both, then top", async ({ page }) => {
    await openFixture(page, "InfoCard");
    const card = fixture(page, ids.longContent);
    const view = card.getByRole("tabpanel");
    await expect.poll(() => visibleFades(view)).toEqual({ bottom: 64 });
    await scrollView(card, 100);
    await expect.poll(() => visibleFades(view)).toEqual({ top: 64, bottom: 64 });
    await scrollView(card, "end");
    await expect.poll(() => visibleFades(view)).toEqual({ top: 64 });
    await scrollView(card, 0);
    await expect.poll(() => visibleFades(view)).toEqual({ bottom: 64 });
  });

  test("the fades follow the open view", async ({ page }) => {
    await openFixture(page, "InfoCard");
    const card = fixture(page, ids.longContent);
    const view = card.getByRole("tabpanel");
    await scrollView(card, "end");
    await expect.poll(() => visibleFades(view)).toEqual({ top: 64 });
    // Another long view opens at its top.
    await card.getByRole("tab", { name: "Learning Diary" }).click();
    await expect.poll(() => visibleFades(view)).toEqual({ bottom: 64 });
    // A short one has nothing to fade.
    await card.getByRole("tab", { name: "Technologies" }).click();
    await expect.poll(() => visibleFades(view)).toEqual({});
    await card.getByRole("tab", { name: "Description" }).click();
    await expect.poll(() => visibleFades(view)).toEqual({ bottom: 64 });
  });

  test("a view that fits shows no fade", async ({ page }) => {
    await openFixture(page, "InfoCard");
    for (const id of [ids.withSubtitle, ids.withoutSubtitle]) {
      const card = fixture(page, id);
      for (const name of Object.keys(VIEWS)) {
        await card.getByRole("tab", { name }).click();
        const view = card.getByRole("tabpanel", { name });
        await expect(view).toBeVisible();
        // A fade that is still coming in doesn't count as visible yet.
        await view.evaluate((el) =>
          Promise.allSettled(el.getAnimations({ subtree: true }).map(({ finished }) => finished)),
        );
        expect(await visibleFades(view), name).toEqual({});
      }
    }
  });

  test("the views are tabs, named after the card", async ({ page }) => {
    await openFixture(page, "InfoCard");
    const card = fixture(page, ids.withSubtitle);
    const tablist = card.getByRole("tablist", { name: "Software Developer views" });
    await expect(tablist.getByRole("tab")).toHaveText(Object.keys(VIEWS));
    const panel = card.getByRole("tabpanel", { name: "Description" });
    await expect(panel).toHaveText(copy.description);
  });

  test("arrow keys switch views", async ({ page }) => {
    await openFixture(page, "InfoCard");
    const card = fixture(page, ids.withSubtitle);
    await page.keyboard.press("Tab");
    await expect(card.getByRole("tab", { name: "Description" })).toBeFocused();
    await page.keyboard.press("ArrowRight");
    await expectOnlyView(card, "Learning Diary");
  });

  test("a view opens at the top, however far the last one was scrolled", async ({ page }) => {
    await openFixture(page, "InfoCard");
    const card = fixture(page, ids.longContent);
    const tab = (name: string) => card.getByRole("tab", { name });
    /** How far `topic`'s paragraphs start below the tabs. */
    const distance = async (topic: string) => {
      const tabs = (await tab("Description").boundingBox())!;
      return (await card.getByText(`${topic} 1:`).boundingBox())!.y - tabs.y;
    };
    /** Scroll the open view to its end, with the keyboard. */
    const scrollToEnd = async (topic: string) => {
      await page.keyboard.press("Tab");
      await page.keyboard.press("End");
      await expect.poll(() => distance(topic)).toBeLessThan(top - 100);
    };
    const top = await distance("Project");

    await tab("Description").focus();
    await scrollToEnd("Project");
    await tab("Learning Diary").click();
    await expect(card.getByText("Lesson 1:")).toBeVisible();
    expect(await distance("Lesson")).toBeCloseTo(top, 0);

    await scrollToEnd("Lesson");
    await tab("Description").click();
    await expect(card.getByText("Project 1:")).toBeVisible();
    expect(await distance("Project")).toBeCloseTo(top, 0);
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
        const tab = fixture(page, id).getByRole("tab", { name });
        await tab.click();
        await expect(tab).toHaveCSS("color", INK);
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

  // long-content above is the top of the scroll.
  for (const [name, top] of [
    ["middle", 100],
    ["bottom", "end"],
  ] as const) {
    test(`long-content scrolled to the ${name} looks right`, async ({ page }) => {
      await openFixture(page, "InfoCard");
      const card = fixture(page, ids.longContent);
      await scrollView(card, top);
      await expect.poll(() => visibleFades(card.getByRole("tabpanel"))).toHaveProperty("top", 64);
      await expect(card).toHaveScreenshot(`long-content-${name}.png`);
    });
  }

  test("learning diary view looks right", async ({ page }) => {
    await openFixture(page, "InfoCard");
    const card = fixture(page, ids.withSubtitle);
    await card.getByRole("tab", { name: "Learning Diary" }).click();
    await expect(card).toHaveScreenshot("learning-diary-view.png");
  });

  test("technologies view looks right", async ({ page }) => {
    await openFixture(page, "InfoCard");
    const card = fixture(page, ids.withSubtitle);
    await card.getByRole("tab", { name: "Technologies" }).click();
    await expect(card).toHaveScreenshot("technologies-view.png");
  });

  // A changed text color or ring covers so few pixels that the default
  // tolerance, a share of the whole card, would let a missing one pass.
  const STATE = { maxDiffPixels: 20 };

  test("hovered view tab looks right", async ({ page }, testInfo) => {
    test.skip(isMobile(testInfo), "touch devices have no hover");
    await openFixture(page, "InfoCard");
    const card = fixture(page, ids.withSubtitle);
    await card.getByRole("tab", { name: "Learning Diary" }).hover();
    await expect(card).toHaveScreenshot("view-tab-hover.png", STATE);
  });

  test("keyboard-focused long view looks right", async ({ page }) => {
    await openFixture(page, "InfoCard");
    const card = fixture(page, ids.longContent);
    await card.getByRole("tab", { name: "Description" }).focus();
    await page.keyboard.press("Tab");
    await expect(card).toHaveScreenshot("long-view-focus.png", STATE);
  });

  test("keyboard-focused view tab looks right", async ({ page }) => {
    await openFixture(page, "InfoCard");
    const card = fixture(page, ids.withSubtitle);
    await page.keyboard.press("Tab");
    await expect(card.getByRole("tab", { name: "Description" })).toBeFocused();
    await expect(card).toHaveScreenshot("view-tab-focus.png", STATE);
  });
});

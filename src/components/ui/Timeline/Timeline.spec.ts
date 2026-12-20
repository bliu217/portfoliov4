import { test, expect } from "@playwright/test";
import { AXE, expectFixtureHasNoNewAxeViolations } from "@e2e/axe-ratchet";
import { fixture, openFixture, tokenColor } from "@e2e/helpers";
import { ids, items } from "./Timeline.fixtures";

/** DESIGN.md's spacing, written out so a wrong token value fails the spec. */
const ENTRY_GAP = 32;
const DATE_GAP = 16;

test.describe("Timeline", () => {
  for (const id of Object.values(ids)) {
    test(`${id}: is a list with each entry's date above its card, in order`, async ({ page }) => {
      await openFixture(page, "Timeline");
      const entries = fixture(page, id).getByRole("list").getByRole("listitem");
      await expect(entries).toHaveCount(items[id].length);
      for (const [i, { date, title }] of items[id].entries()) {
        const entry = entries.nth(i);
        const dateBox = (await entry.getByText(date, { exact: true }).boundingBox())!;
        const cardBox = (await entry.locator(".bento-component").boundingBox())!;
        await expect(entry.getByRole("tablist", { name: `${title} views` })).toBeVisible();
        expect(cardBox.y - (dateBox.y + dateBox.height)).toBeCloseTo(DATE_GAP, 0);
      }
    });
  }

  test("entries are 32px apart, with nothing after the last", async ({ page }) => {
    await openFixture(page, "Timeline");
    const list = fixture(page, ids.several).getByRole("list");
    const boxes = [];
    for (const entry of await list.getByRole("listitem").all()) {
      boxes.push((await entry.boundingBox())!);
    }
    for (const [i, box] of boxes.slice(1).entries()) {
      expect(box.y - (boxes[i].y + boxes[i].height)).toBeCloseTo(ENTRY_GAP, 0);
    }
    const listBox = (await list.boundingBox())!;
    const last = boxes.at(-1)!;
    expect(last.y + last.height).toBeCloseTo(listBox.y + listBox.height, 0);
  });

  test("dates are bold Label text in Ink Subtle, centered over full-width cards", async ({
    page,
  }) => {
    await openFixture(page, "Timeline");
    const subtle = await tokenColor(page, "ink-subtle");
    const list = fixture(page, ids.several).getByRole("list");
    const listBox = (await list.boundingBox())!;
    for (const { date } of items.several) {
      const label = list.getByText(date, { exact: true });
      await expect(label).toHaveCSS("font-size", "14px");
      await expect(label).toHaveCSS("font-weight", "700");
      await expect(label).toHaveCSS("color", subtle);
      // The text itself, whatever the width of its box.
      const text = await label.evaluate((el) => {
        const range = document.createRange();
        range.selectNodeContents(el);
        const { x, width } = range.getBoundingClientRect();
        return { x, width };
      });
      expect(text.x + text.width / 2).toBeCloseTo(listBox.x + listBox.width / 2, 0);
    }
    for (const card of await list.locator(".bento-component").all()) {
      expect((await card.boundingBox())!.width).toBeCloseTo(listBox.width, 0);
    }
  });

  test("Tab goes through the cards in order, and each keeps its own view", async ({ page }) => {
    await openFixture(page, "Timeline");
    const entries = fixture(page, ids.several).getByRole("listitem");
    const tab = (entry: number, name: string) =>
      entries.nth(entry).getByRole("tab", { name, exact: true });
    await tab(0, "Description").focus();
    await page.keyboard.press("ArrowRight");
    await expect(tab(0, "Learning Diary")).toHaveAttribute("aria-selected", "true");
    for (const i of [1, 2]) {
      await expect(tab(i, "Description")).toHaveAttribute("aria-selected", "true");
    }
    // A card may hold more than one Tab stop; the next card's tabs come after them.
    const stops: number[] = [];
    for (let presses = 0; presses < 9 && stops.at(-1) !== 2; presses++) {
      await page.keyboard.press("Tab");
      const stop = await entries.evaluateAll((els) =>
        els.findIndex((el) => el.contains(document.activeElement)),
      );
      stops.push(stop);
    }
    expect([...new Set(stops.filter((stop) => stop > 0))]).toEqual([1, 2]);
    await expect(tab(2, "Description")).toBeFocused();
  });

  test("fixtures page has no axe violations", AXE, async ({ page }, testInfo) => {
    await expectFixtureHasNoNewAxeViolations(page, testInfo, "Timeline");
  });

  for (const id of Object.values(ids)) {
    test(`${id} looks right`, async ({ page }) => {
      await openFixture(page, "Timeline");
      await expect(fixture(page, id)).toHaveScreenshot(`${id}.png`);
    });
  }
});

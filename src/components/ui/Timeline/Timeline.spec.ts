import { test, expect, type Locator } from "@playwright/test";
import { AXE, expectFixtureHasNoNewAxeViolations } from "@e2e/axe-ratchet";
import { fixture, isMobile, openFixture, tokenColor } from "@e2e/helpers";
import { ids } from "./Timeline.fixtures";

/** DESIGN.md's spacing, written out so a wrong token value fails the spec. */
const ENTRY_GAP = 32;

/** Newest first, with each entry's date as it reads. */
const ORDER = [
  ["Ongoing, newer", "Sep 2025 – Present"],
  ["Ongoing, older", "Sep 2024 – Present"],
  ["Ended last, started later", "Jan 2025 – Aug 2025"],
  ["Ended last", "May 2024 – Aug 2025"],
  ["Ended first", "Jan 2023 – Apr 2023"],
] as const;

const box = async (locator: Locator) => (await locator.boundingBox())!;
const line = (entry: Locator) => entry.locator("[aria-hidden] > div").first();
const dot = (entry: Locator) => entry.locator("[aria-hidden] > div").last();

test.describe("Timeline", () => {
  test("is a list with ongoing entries first, then the most recent to end", async ({ page }) => {
    await openFixture(page, "Timeline");
    const entries = fixture(page, ids.several).getByRole("listitem");
    await expect(entries).toHaveCount(ORDER.length);
    for (const [i, [title, date]] of ORDER.entries()) {
      await expect(entries.nth(i).getByRole("heading")).toHaveText(title);
      await expect(entries.nth(i).getByRole("paragraph").first()).toHaveText(date);
    }
  });

  test("ongoing Projects come first, by last commit rather than start, then finished ones by end", async ({
    page,
  }) => {
    await openFixture(page, "Timeline");
    const entries = fixture(page, ids.projects).getByRole("listitem");
    await expect(entries.getByRole("heading")).toHaveText([
      "Worked on last",
      "Worked on before that",
      "Worked on longest ago",
      "Ended last",
      "Ended first",
    ]);
    // Built in one month, so dated once.
    await expect(entries.last().getByRole("paragraph").first()).toHaveText("Mar 2025");
  });

  test("an entry that starts and ends in the same year shows it once", async ({ page }) => {
    await openFixture(page, "Timeline");
    const entry = fixture(page, ids.single).getByRole("listitem");
    await expect(entry.getByRole("paragraph").first()).toHaveText("2024");
  });

  test("ongoing entries have a filled dot, finished ones a hollow one", async ({ page }) => {
    await openFixture(page, "Timeline");
    const entries = fixture(page, ids.several).getByRole("listitem");
    const ink = await tokenColor(page, "ink");
    const canvas = await tokenColor(page, "canvas");
    for (const [i, [, date]] of ORDER.entries()) {
      const ongoing = date.endsWith("Present");
      await expect(dot(entries.nth(i))).toHaveCSS("background-color", ongoing ? ink : canvas);
      await expect(dot(entries.nth(i))).toHaveCSS("border-color", ink);
    }
  });

  test("one line runs through every dot, from the first to past the last", async ({ page }) => {
    await openFixture(page, "Timeline");
    const entries = await fixture(page, ids.several).getByRole("listitem").all();
    let end: number | undefined;
    for (const [i, entry] of entries.entries()) {
      const part = await box(line(entry));
      const spot = await box(dot(entry));
      expect(part.width).toBe(2);
      expect(part.x + part.width / 2).toBeCloseTo(spot.x + spot.width / 2, 0);
      // Starts at the first dot, then picks up where the last part stopped.
      expect(part.y).toBeCloseTo(i === 0 ? spot.y + spot.height / 2 : end!, 0);
      end = part.y + part.height;
      expect(end).toBeGreaterThan(spot.y + spot.height);
    }
    // It fades out inside the last entry.
    const last = await box(entries.at(-1)!);
    expect(end).toBeCloseTo(last.y + last.height, 0);
    await expect(line(entries.at(-1)!)).toHaveCSS("background-image", /^linear-gradient/);
  });

  test("entries are 32px apart", async ({ page }) => {
    await openFixture(page, "Timeline");
    const boxes = [];
    for (const entry of await fixture(page, ids.several).getByRole("listitem").all()) {
      boxes.push(await box(entry));
    }
    for (const [i, { y }] of boxes.slice(1).entries()) {
      expect(y - (boxes[i].y + boxes[i].height)).toBeCloseTo(ENTRY_GAP, 0);
    }
  });

  test("dates are bold Label text in Ink Muted", async ({ page }) => {
    await openFixture(page, "Timeline");
    const date = fixture(page, ids.several).getByRole("paragraph").first();
    await expect(date).toHaveCSS("font-size", "14px");
    await expect(date).toHaveCSS("font-weight", "700");
    await expect(date).toHaveCSS("color", await tokenColor(page, "ink-muted"));
  });

  for (const [width, beside] of [
    [1023, false],
    [1024, true],
  ] as const) {
    test(`at ${width}px the date is ${beside ? "left of the dot, on two lines" : "above the card, on one"}`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height: 900 });
      await openFixture(page, "Timeline");
      const entry = fixture(page, ids.several).getByRole("listitem").first();
      const date = await box(entry.getByRole("paragraph").first());
      const card = await box(entry.locator(".bento-component"));
      const spot = await box(dot(entry));
      expect(spot.y + spot.height / 2).toBeCloseTo(date.y + date.height / 2, 0);
      expect(date.height).toBe(beside ? 40 : 20);
      if (beside) {
        expect(date.x + date.width).toBeLessThan(spot.x);
        expect(spot.x + spot.width).toBeLessThan(card.x);
        expect(spot.y + spot.height / 2).toBeCloseTo(card.y + card.height / 2, 0);
      } else {
        expect(date.x).toBeCloseTo(card.x, 0);
        expect(card.y - (date.y + date.height)).toBeCloseTo(8, 0);
      }
    });
  }

  test("Tab goes through the cards in order, and each opens its own entry", async ({ page }) => {
    await openFixture(page, "Timeline");
    const entries = fixture(page, ids.several).getByRole("listitem");
    for (const [i, [title]] of ORDER.entries()) {
      await page.keyboard.press("Tab");
      await expect(entries.nth(i).getByRole("button")).toBeFocused();
      await page.keyboard.press("Enter");
      await expect(page.getByRole("dialog").getByRole("heading", { level: 2 })).toHaveText(title);
      await page.keyboard.press("Escape");
      await expect(page.getByRole("dialog")).toHaveCount(0);
    }
  });

  test("fixtures page has no axe violations", AXE, async ({ page }, testInfo) => {
    await expectFixtureHasNoNewAxeViolations(page, testInfo, "Timeline");
  });

  for (const id of Object.values(ids)) {
    test(`${id} looks right`, async ({ page }, testInfo) => {
      await openFixture(page, "Timeline");
      // The line is 2px wide, so the default tolerance would miss part of it.
      await expect(fixture(page, id)).toHaveScreenshot(`${id}.png`, {
        maxDiffPixels: isMobile(testInfo) ? 40 : 60,
      });
    });
  }
});

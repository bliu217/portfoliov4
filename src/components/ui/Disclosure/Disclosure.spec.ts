import { test, expect, type Page } from "@playwright/test";
import { AXE, expectFixtureHasNoNewAxeViolations } from "@e2e/axe-ratchet";
import {
  expectFocusRing,
  fixture,
  isMobile,
  openFixture,
  RADIUS,
  tokenColor,
  TRANSITIONS,
} from "@e2e/helpers";
import { content, ids } from "./Disclosure.fixtures";

/** The parts of the Disclosure in fixture `id`, or its `nth` one in a list. */
function parts(page: Page, id: string, nth = 0) {
  const details = fixture(page, id).locator("details").nth(nth);
  const summary = details.locator("summary");
  return { details, summary, chevron: summary.locator("svg") };
}

/** How a property of the open box's `::details-content` changes: its duration and easing. */
const detailsContentTransition = (details: ReturnType<typeof parts>["details"]) =>
  details.evaluate((el) => {
    const css = getComputedStyle(el, "::details-content");
    return {
      property: css.transitionProperty,
      duration: css.transitionDuration,
      easing: css.transitionTimingFunction,
    };
  });

test.describe("Disclosure", () => {
  test("starts closed, showing only its title", async ({ page }) => {
    await openFixture(page, "Disclosure");
    const { details, summary } = parts(page, ids.short);
    await expect(details).not.toHaveAttribute("open");
    await expect(summary).toHaveText(content.short.title);
    await expect(details.getByText(content.short.body)).toBeHidden();
    // The title isn't a heading: the section around it has that.
    await expect(fixture(page, ids.short).getByRole("heading")).toHaveCount(0);
  });

  test("opens and closes on a click anywhere on the title row", async ({ page }) => {
    await openFixture(page, "Disclosure");
    const { details, summary } = parts(page, ids.short);
    const row = (await summary.boundingBox())!;
    // Far from the title, near the chevron's side.
    await page.mouse.click(row.x + row.width - 60, row.y + row.height / 2);
    await expect(details).toHaveAttribute("open");
    await expect(details.getByText(content.short.body)).toBeVisible();
    await summary.click();
    await expect(details).not.toHaveAttribute("open");
    await expect(details.getByText(content.short.body)).toBeHidden();
  });

  test("opens and closes with Enter and Space", async ({ page }) => {
    await openFixture(page, "Disclosure");
    const { details } = parts(page, ids.short);
    await page.keyboard.press("Tab");
    await expect(details.locator("summary")).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(details).toHaveAttribute("open");
    await page.keyboard.press("Space");
    await expect(details).not.toHaveAttribute("open");
  });

  test("boxes open on their own, so several can be open at once", async ({ page }) => {
    await openFixture(page, "Disclosure");
    const first = parts(page, ids.list, 0);
    const second = parts(page, ids.list, 1);
    await first.summary.click();
    await second.summary.click();
    await expect(first.details).toHaveAttribute("open");
    await expect(second.details).toHaveAttribute("open");
    await expect(parts(page, ids.list, 2).details).not.toHaveAttribute("open");
  });

  test("is a named, keyboard-reachable control with a decorative chevron", async ({ page }) => {
    await openFixture(page, "Disclosure");
    const { summary, chevron } = parts(page, ids.short);
    await expect(summary).toHaveAccessibleName(content.short.title);
    await expect(chevron).toHaveAttribute("aria-hidden", "true");
  });

  test("is a Surface Raised panel with tile corners, 16px/24px padding, and a Body 700 title", async ({
    page,
  }) => {
    await openFixture(page, "Disclosure");
    const { details, summary } = parts(page, ids.short);
    await expect(details).toHaveCSS("background-color", await tokenColor(page, "surface-raised"));
    await expect(details).toHaveCSS("border-radius", RADIUS.tile);
    await expect(details).toHaveCSS("border-width", "0px");
    await expect(summary).toHaveCSS("padding", "16px 24px");
    await expect(summary).toHaveCSS("font-size", "16px");
    await expect(summary).toHaveCSS("font-weight", "700");
    await expect(summary).toHaveCSS("color", await tokenColor(page, "ink"));
    await summary.click();
    await expect(details.getByText(content.short.body)).toHaveCSS(
      "color",
      await tokenColor(page, "ink-muted"),
    );
  });

  test("the title row is at least 24px tall and as wide as the box", async ({ page }) => {
    await openFixture(page, "Disclosure");
    const { details, summary } = parts(page, ids.short);
    const row = (await summary.boundingBox())!;
    const box = (await details.boundingBox())!;
    expect(row.height).toBeGreaterThanOrEqual(24);
    expect(row.width).toBeCloseTo(box.width, 0);
  });

  test("its text stops at 65 characters, title and body alike", async ({ page }) => {
    await openFixture(page, "Disclosure");
    const { summary, details } = parts(page, ids.long);
    await summary.click();
    const maxWidth = await page.evaluate(() => {
      const probe = document.createElement("div");
      probe.style.width = "65ch";
      document.querySelector("details")!.append(probe);
      const width = probe.getBoundingClientRect().width;
      probe.remove();
      return width;
    });
    const title = (await summary.locator("span").boundingBox())!;
    const body = (await details.getByText(content.long.body).boundingBox())!;
    expect(title.width).toBeLessThanOrEqual(maxWidth + 1);
    expect(body.width).toBeLessThanOrEqual(maxWidth + 1);
  });

  test("shows keyboard focus on the title row", async ({ page }) => {
    await openFixture(page, "Disclosure");
    await page.keyboard.press("Tab");
    const { summary } = parts(page, ids.short);
    await expect(summary).toBeFocused();
    await expectFocusRing(summary);
    await expect(fixture(page, ids.short)).toHaveScreenshot("short-focus.png", {
      maxDiffPixels: 20,
    });
  });

  test("the chevron goes from Ink Muted to Ink on hover", async ({ page }, testInfo) => {
    test.skip(isMobile(testInfo), "No hover on touch.");
    await openFixture(page, "Disclosure");
    const { summary, chevron } = parts(page, ids.short);
    await expect(chevron).toHaveCSS("color", await tokenColor(page, "ink-muted"));
    await summary.hover();
    await expect(chevron).toHaveCSS("color", await tokenColor(page, "ink"));
  });

  test.describe("with motion", () => {
    test.use({ reducedMotion: "no-preference" });

    test("the height animates over base, and the chevron turns over fast", async ({ page }) => {
      await openFixture(page, "Disclosure");
      const { details, chevron } = parts(page, ids.short);
      expect(await detailsContentTransition(details)).toEqual({
        property: "height, content-visibility",
        duration: `${TRANSITIONS.base.duration}, ${TRANSITIONS.base.duration}`,
        easing: `${TRANSITIONS.base.easing}, ${TRANSITIONS.base.easing}`,
      });
      await expect(chevron).toHaveCSS("transition-duration", TRANSITIONS.fast.duration);
      await expect(chevron).toHaveCSS("transition-timing-function", TRANSITIONS.fast.easing);
      await parts(page, ids.short).summary.click();
      await expect(chevron).toHaveCSS("rotate", "180deg");
    });
  });

  test("under reduced motion, it opens and turns instantly", async ({ page }) => {
    // playwright.config.ts emulates prefers-reduced-motion: reduce.
    await openFixture(page, "Disclosure");
    const { details, chevron } = parts(page, ids.short);
    expect((await detailsContentTransition(details)).duration).toBe("0s");
    await expect(chevron).toHaveCSS("transition-property", "none");
  });

  test("fixtures page has no axe violations", AXE, async ({ page }, testInfo) => {
    await expectFixtureHasNoNewAxeViolations(page, testInfo, "Disclosure");
  });

  for (const id of Object.values(ids)) {
    test(`${id} looks right, closed`, async ({ page }) => {
      await openFixture(page, "Disclosure");
      await expect(fixture(page, id)).toHaveScreenshot(`${id}.png`);
    });
  }

  test("long looks right, open", async ({ page }) => {
    await openFixture(page, "Disclosure");
    await parts(page, ids.long).summary.click();
    await page.mouse.move(0, 0);
    await expect(fixture(page, ids.long)).toHaveScreenshot("long-open.png");
  });
});

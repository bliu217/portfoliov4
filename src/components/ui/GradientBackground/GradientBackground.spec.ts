import { test, expect, type Locator, type Page } from "@playwright/test";
import { AXE, expectFixtureHasNoNewAxeViolations } from "@e2e/axe-ratchet";
import { fixture, isMobile, openFixture } from "@e2e/helpers";
import { customBlobs, ids } from "./GradientBackground.fixtures";

/**
 * GradientBackground is decorative: it has no role, name or interaction states,
 * so it is found by being hidden from assistive tech.
 */

/** The blobs of the background inside `root`. */
function blobsOf(root: Locator) {
  return root.locator("[aria-hidden='true'] > *");
}

/** The instance the root layout renders behind every page from `md` up. */
function layoutBackground(page: Page) {
  return page.locator("[aria-hidden='true']:not([data-fixture] *)");
}

/**
 * Hide every instance but the one in fixture `id`. The large blurs are slow to
 * rasterize, and all of them at once can outlast the screenshot timeout.
 */
async function showOnly(page: Page, id: string) {
  await page.addStyleTag({
    content: `[data-fixture]:not([data-fixture="${id}"]),
      [aria-hidden="true"]:not([data-fixture] *) { display: none !important; }`,
  });
}

/** Pause a blob `ms` into its loops and read its center and color there. */
async function blobAt(blob: Locator, ms: number) {
  return blob.evaluate((el, time) => {
    for (const animation of el.getAnimations()) {
      animation.pause();
      animation.currentTime = time;
    }
    const { x, y, width, height } = el.getBoundingClientRect();
    return {
      x: Math.round(x + width / 2),
      y: Math.round(y + height / 2),
      color: getComputedStyle(el).backgroundColor,
    };
  }, ms);
}

test.describe("GradientBackground", () => {
  test("draws five blobs by default, or the ones it is given", async ({ page }) => {
    await openFixture(page, "GradientBackground");
    await expect(blobsOf(fixture(page, ids.defaults))).toHaveCount(5);
    const blobs = blobsOf(fixture(page, ids.customBlobs));
    await expect(blobs).toHaveCount(customBlobs.length);
    for (const [i, { size }] of customBlobs.entries()) {
      await expect(blobs.nth(i)).toHaveCSS("width", `${size}px`);
      await expect(blobs.nth(i)).toHaveCSS("height", `${size}px`);
    }
  });

  test("blobs drift and change hue in an endless loop", async ({ page }) => {
    // Motion is what's under test.
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await openFixture(page, "GradientBackground");
    const blob = blobsOf(fixture(page, ids.customBlobs)).first();
    const loops = await blob.evaluate((el) =>
      el.getAnimations().map((a) => [a.playState, a.effect!.getComputedTiming().iterations]),
    );
    expect(loops).toEqual([
      ["running", Infinity],
      ["running", Infinity],
    ]);

    // This blob moves on a 10s loop and changes color on a 20s one.
    const start = await blobAt(blob, 0);
    const moved = await blobAt(blob, 2_000);
    const halfway = await blobAt(blob, 10_000);
    expect(start.color).toBe("rgb(29, 78, 216)");
    expect(Math.hypot(moved.x - start.x, moved.y - start.y)).toBeGreaterThan(50);
    expect(halfway).toEqual({ x: start.x, y: start.y, color: "rgb(220, 38, 38)" });
  });

  test("two instances on a page each keep their own motion and colors", async ({ page }) => {
    // Motion is what's under test.
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await openFixture(page, "GradientBackground");
    const backgrounds = fixture(page, ids.twoInstances).locator("[aria-hidden='true']");
    await expect(backgrounds).toHaveCount(2);

    // Both move on a 10s loop and change color on a 20s one. A fifth into its
    // loop, a blob is one moveRange to the right of where it started.
    const expected = [
      { drift: 100, from: "rgb(29, 78, 216)", to: "rgb(220, 38, 38)" },
      { drift: 40, from: "rgb(21, 128, 61)", to: "rgb(202, 138, 4)" },
    ];
    for (const [i, { drift, from, to }] of expected.entries()) {
      const blob = backgrounds.nth(i).locator("> *").first();
      const start = await blobAt(blob, 0);
      const moved = await blobAt(blob, 2_000);
      const halfway = await blobAt(blob, 10_000);
      expect([start.color, halfway.color]).toEqual([from, to]);
      // Each position is rounded, so their difference can be 1px off.
      expect(Math.abs(moved.x - start.x - drift)).toBeLessThanOrEqual(1);
    }
  });

  test("holds still under reduced motion, where the animation starts", async ({ page }) => {
    const places = () =>
      blobsOf(fixture(page, ids.defaults)).evaluateAll((blobs) =>
        blobs.map((el) => {
          for (const animation of el.getAnimations()) {
            animation.pause();
            animation.currentTime = 0;
          }
          const { x, y } = el.getBoundingClientRect();
          return { x, y, color: getComputedStyle(el).backgroundColor };
        }),
      );
    // playwright.config.ts already asks for reduced motion.
    await openFixture(page, "GradientBackground");
    const animations = await page
      .locator("[aria-hidden='true'] > *")
      .evaluateAll((blobs) => blobs.map((el) => el.getAnimations().length));
    expect(animations.length).toBeGreaterThan(0);
    expect(new Set(animations)).toEqual(new Set([0]));
    const resting = await places();

    await page.emulateMedia({ reducedMotion: "no-preference" });
    expect(resting).toEqual(await places());
    // The first frame is the blob's configured corner (62%, 8%) of the 640px tall frame.
    const frame = (await blobsOf(fixture(page, ids.defaults)).first().locator("..").boundingBox())!;
    expect(resting[0].x - frame.x).toBeCloseTo(frame.width * 0.62, 0);
    expect(resting[0].y - frame.y).toBeCloseTo(640 * 0.08, 0);
  });

  test("stays behind content and never takes the pointer", async ({ page }) => {
    await openFixture(page, "GradientBackground");
    const region = fixture(page, ids.behindContent);
    // click() fails if anything covers the button.
    await region.getByRole("button", { name: "In front" }).click();
    const background = region.locator("[aria-hidden='true']");
    const hit = await background.evaluate((el) => {
      // elementFromPoint finds nothing outside the viewport.
      el.scrollIntoView({ block: "center" });
      const { left, top, width, height } = el.getBoundingClientRect();
      const under = document.elementFromPoint(left + width / 2, top + height / 2);
      return {
        inFixture: !!under?.closest("[data-fixture]"),
        inBackground: el.contains(under),
      };
    });
    expect(hit).toEqual({ inFixture: true, inBackground: false });
  });

  test("covers the viewport and stays put when the page scrolls", async ({ page }, testInfo) => {
    test.skip(isMobile(testInfo), "the layout only shows the background from md up");
    await openFixture(page, "GradientBackground");
    const background = layoutBackground(page);
    const viewport = { x: 0, y: 0, ...page.viewportSize()! };
    expect(await background.boundingBox()).toEqual(viewport);
    await page.evaluate(() => window.scrollTo(0, 500));
    expect(await page.evaluate(() => window.scrollY)).toBe(500);
    expect(await background.boundingBox()).toEqual(viewport);
  });

  test("is not a keyboard stop", async ({ page }) => {
    await openFixture(page, "GradientBackground");
    // The fixtures' own button is the only stop on the page.
    await page.keyboard.press("Tab");
    await expect(page.getByRole("button", { name: "In front" })).toBeFocused();
    await page.keyboard.press("Tab");
    await expect(page.locator("main :focus")).toHaveCount(0);
  });

  test("fixtures page has no new axe violations", AXE, async ({ page }, testInfo) => {
    await expectFixtureHasNoNewAxeViolations(page, testInfo, "GradientBackground");
  });

  for (const id of Object.values(ids)) {
    test(`${id} looks right`, async ({ page }) => {
      await openFixture(page, "GradientBackground");
      await showOnly(page, id);
      // The field is so dark that the default threshold (0.2) lets a blue blob
      // pass for a red one.
      await expect(fixture(page, id)).toHaveScreenshot(`${id}.png`, { threshold: 0.02 });
    });
  }
});

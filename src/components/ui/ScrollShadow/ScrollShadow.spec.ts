import { test, expect, type Locator } from "@playwright/test";
import { AXE, expectFixtureHasNoNewAxeViolations } from "@e2e/axe-ratchet";
import { fixture, openFixture, RADIUS, TRANSITIONS, transitionOf } from "@e2e/helpers";
import { ids } from "./ScrollShadow.fixtures";

/**
 * ScrollShadow is not interactive itself: it is a scroll container that shows
 * a Surface edge fade on each side that has more content. The fades are
 * decorative, with no role or name, so `visibleFades` finds them by what they paint.
 */

/** The edges of `region` that have a gradient over them, and how tall it is. */
async function visibleFades(region: Locator) {
  return region.evaluate((el) => {
    const box = el.getBoundingClientRect();
    const shown: { top?: number; bottom?: number } = {};
    for (const child of el.querySelectorAll("*")) {
      const { backgroundImage, opacity } = getComputedStyle(child);
      if (!backgroundImage.startsWith("linear-gradient") || Number(opacity) < 1) continue;
      const { top, bottom, height } = child.getBoundingClientRect();
      if (Math.abs(top - box.top) < 1) shown.top = height;
      if (Math.abs(bottom - box.bottom) < 1) shown.bottom = height;
    }
    return shown;
  });
}

/** Scroll the region to `top` px, or to its end. */
async function scrollTo(region: Locator, top: number | "end") {
  await region.getByText("Tile 1", { exact: true }).evaluate((el, to) => {
    let scroller = el.parentElement!;
    while (scroller.scrollHeight <= scroller.clientHeight) scroller = scroller.parentElement!;
    scroller.scrollTop = to === "end" ? scroller.scrollHeight : to;
  }, top);
}

test.describe("ScrollShadow", () => {
  test("overflowing content can be scrolled to its end", async ({ page }) => {
    await openFixture(page, "ScrollShadow");
    const last = fixture(page, ids.overflowing).getByText("Tile 6");
    await expect(last).not.toBeInViewport();
    await last.scrollIntoViewIfNeeded();
    await expect(last).toBeInViewport();
  });

  test("fades show on the edges with more content: bottom, both, then top", async ({ page }) => {
    await openFixture(page, "ScrollShadow");
    const region = fixture(page, ids.overflowing);
    await expect.poll(() => visibleFades(region)).toEqual({ bottom: 64 });
    await scrollTo(region, 100);
    await expect.poll(() => visibleFades(region)).toEqual({ top: 64, bottom: 64 });
    await scrollTo(region, "end");
    await expect.poll(() => visibleFades(region)).toEqual({ top: 64 });
    await scrollTo(region, 0);
    await expect.poll(() => visibleFades(region)).toEqual({ bottom: 64 });
  });

  test("the fade height can be changed", async ({ page }) => {
    await openFixture(page, "ScrollShadow");
    const region = fixture(page, ids.shortFades);
    await scrollTo(region, 100);
    await expect.poll(() => visibleFades(region)).toEqual({ top: 32, bottom: 32 });
  });

  test("fades follow content being added and removed", async ({ page }) => {
    await openFixture(page, "ScrollShadow");
    const region = fixture(page, ids.fits);
    const button = region.getByRole("button", { name: "Action 1" });
    expect(await visibleFades(region)).toEqual({});
    await button.evaluate((el) => {
      const filler = document.createElement("div");
      filler.id = "filler";
      filler.style.height = "1000px";
      el.after(filler);
    });
    await expect.poll(() => visibleFades(region)).toEqual({ bottom: 64 });
    await region.locator("#filler").evaluate((el) => el.remove());
    await expect.poll(() => visibleFades(region)).toEqual({});
  });

  test("fades follow the container being resized", async ({ page }) => {
    await openFixture(page, "ScrollShadow");
    const region = fixture(page, ids.fits);
    const resize = (height: string) =>
      region.evaluate((el, value) => {
        (el.firstElementChild as HTMLElement).style.height = value;
      }, height);
    expect(await visibleFades(region)).toEqual({});
    await resize("80px");
    await expect.poll(() => visibleFades(region)).toEqual({ bottom: 64 });
    await resize("320px");
    await expect.poll(() => visibleFades(region)).toEqual({});
  });

  test("a fade doesn't block the content under it", async ({ page }) => {
    await openFixture(page, "ScrollShadow");
    const region = fixture(page, ids.overflowing);
    await expect.poll(() => visibleFades(region)).toEqual({ bottom: 64 });
    const hit = await region.evaluate((el) => {
      const { left, width, bottom } = el.getBoundingClientRect();
      const under = document.elementFromPoint(left + width / 2, bottom - 8)!;
      return { inRegion: el.contains(under), paints: getComputedStyle(under).backgroundImage };
    });
    expect(hit).toEqual({ inRegion: true, paints: "none" });
  });

  test("tabbing through the content scrolls it and updates the fades", async ({ page }) => {
    await openFixture(page, "ScrollShadow");
    const region = fixture(page, ids.overflowing);
    await region.getByRole("button", { name: "Action 1" }).focus();
    for (let i = 2; i <= 6; i++) {
      await page.keyboard.press("Tab");
      const action = region.getByRole("button", { name: `Action ${i}` });
      await expect(action).toBeFocused();
      await expect(action).toBeInViewport();
    }
    await expect.poll(() => visibleFades(region)).toHaveProperty("top", 64);
  });

  test("edge fades use the tile radius and fade at the base duration", async ({ page }) => {
    await openFixture(page, "ScrollShadow");
    const fades = fixture(page, ids.overflowing).locator("[class*='bg-linear-to-']");
    await expect(fades).toHaveCount(2);
    const [top, bottom] = await fades.all();
    await expect(top).toHaveCSS("border-radius", `${RADIUS.tile} ${RADIUS.tile} 0px 0px`);
    await expect(bottom).toHaveCSS("border-radius", `0px 0px ${RADIUS.tile} ${RADIUS.tile}`);
    for (const fade of [top, bottom]) {
      expect(await transitionOf(fade, "opacity")).toEqual(TRANSITIONS.base);
    }
  });

  test("fixtures page has no new axe violations", AXE, async ({ page }, testInfo) => {
    await expectFixtureHasNoNewAxeViolations(page, testInfo, "ScrollShadow");
  });

  test("at the top, only the bottom fade shows", async ({ page }) => {
    await openFixture(page, "ScrollShadow");
    await expect(fixture(page, ids.overflowing)).toHaveScreenshot("overflowing-top.png");
  });

  test("in the middle, both fades show", async ({ page }) => {
    await openFixture(page, "ScrollShadow");
    const region = fixture(page, ids.overflowing);
    await region.getByText("Tile 3").evaluate((el) => el.scrollIntoView({ block: "center" }));
    await expect(region).toHaveScreenshot("overflowing-middle.png");
  });

  test("at the bottom, only the top fade shows", async ({ page }) => {
    await openFixture(page, "ScrollShadow");
    const region = fixture(page, ids.overflowing);
    await region.getByText("Tile 6").evaluate((el) => el.scrollIntoView({ block: "end" }));
    await expect(region).toHaveScreenshot("overflowing-bottom.png");
  });

  test("content that fits shows no fades", async ({ page }) => {
    await openFixture(page, "ScrollShadow");
    await expect(fixture(page, ids.fits)).toHaveScreenshot("fits.png");
  });

  test("short fades look right", async ({ page }) => {
    await openFixture(page, "ScrollShadow");
    const region = fixture(page, ids.shortFades);
    await scrollTo(region, 100);
    await expect(region).toHaveScreenshot("short-fades.png");
  });

  test("text-only content looks right", async ({ page }) => {
    await openFixture(page, "ScrollShadow");
    await expect(fixture(page, ids.textOnly)).toHaveScreenshot("text-only.png");
  });
});

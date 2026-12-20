import { test, expect, type Page } from "@playwright/test";
import { AXE, expectFixtureHasNoNewAxeViolations } from "@e2e/axe-ratchet";
import {
  expectFocusRing,
  fixture,
  openFixture,
  RADIUS,
  scrollTo,
  TRANSITIONS,
  transitionOf,
  visibleFades,
} from "@e2e/helpers";
import { ids } from "./ScrollShadow.fixtures";

/**
 * ScrollShadow is a scroll container that shows a Surface edge fade on each side
 * that has more content. It is a keyboard stop only when it has to be: it
 * overflows and nothing in it can take the focus. The fades are decorative, with
 * no role or name, so `visibleFades` finds them by what they paint.
 */

/** The modal variant's own box, which holds its scroller and fades: the second child of the sheet. */
const modalIn = (page: Page, id: string) => fixture(page, id).locator("> div > div");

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

  test("the fades can be shorter", async ({ page }) => {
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

  test("text-only content is a keyboard stop that scrolls, with a ring inside its edge", async ({
    page,
  }) => {
    await openFixture(page, "ScrollShadow");
    const region = fixture(page, ids.textOnly);
    // Set by the component: browsers other than Chromium and Firefox add no stop.
    const stop = region.locator("[tabindex='0']");
    await expect(stop).toHaveCount(1);
    await fixture(page, ids.shortFades).getByRole("button", { name: "Action 6" }).focus();
    await page.keyboard.press("Tab");
    await expect(stop).toBeFocused();
    // Inside: the columns it fills clip whatever is drawn around it.
    await expectFocusRing(stop, { inset: true });
    await expect(stop).toHaveCSS("border-radius", RADIUS.tile);
    await page.keyboard.press("End");
    await expect(region.getByText("Note 6")).toBeInViewport();
    await expect.poll(() => visibleFades(region)).toEqual({ top: 64 });
  });

  test("is a stop only while it overflows and holds nothing focusable", async ({ page }) => {
    await openFixture(page, "ScrollShadow");
    // Tabbing through their buttons already scrolls these, or there is nothing to scroll.
    for (const id of [ids.overflowing, ids.shortFades, ids.fits]) {
      await expect(fixture(page, id).locator("[tabindex]")).toHaveCount(0);
    }
    const region = fixture(page, ids.textOnly);
    const stop = region.locator("[tabindex='0']");
    const resize = (height: string) =>
      region.evaluate((el, value) => {
        (el.firstElementChild as HTMLElement).style.height = value;
      }, height);
    await resize("2000px");
    await expect(stop).toHaveCount(0);
    await resize("320px");
    await expect(stop).toHaveCount(1);
    await region.getByText("Note 1").evaluate((el) => {
      el.append(Object.assign(document.createElement("button"), { textContent: "New" }));
    });
    await expect(stop).toHaveCount(0);
  });

  test("is a named region, but only while it is a stop", async ({ page }) => {
    await openFixture(page, "ScrollShadow");
    const named = page.getByRole("region", { name: "Notes", exact: true });
    await expect(named).toHaveCount(1);
    await expect(named).toHaveAttribute("tabindex", "0");
    // Not a stop: no landmark for a column that is only a layout.
    await expect(page.getByRole("region", { name: "Tiles", exact: true })).toHaveCount(0);
  });

  test("becomes a stop when its controls are disabled, hidden or taken out of the tab order", async ({
    page,
  }) => {
    await openFixture(page, "ScrollShadow");
    const region = fixture(page, ids.overflowing);
    const stop = region.getByRole("region", { name: "Tiles", exact: true });
    /** Set or remove an attribute on every button, with nothing else changing. */
    const toggle = (attribute: string, value: string, on: boolean) =>
      region.locator("button").evaluateAll(
        (buttons, [name, set, add]) => {
          for (const button of buttons) {
            if (add) button.setAttribute(name, set);
            else button.removeAttribute(name);
          }
        },
        [attribute, value, on] as const,
      );
    for (const [attribute, value] of [
      ["disabled", ""],
      ["hidden", ""],
      ["class", "hidden"],
      ["tabindex", "-1"],
    ]) {
      await toggle(attribute, value, true);
      await expect(stop, attribute).toHaveCount(1);
      await toggle(attribute, value, false);
      await expect(stop, attribute).toHaveCount(0);
    }
  });

  test("fades follow content that grows without a DOM change", async ({ page }) => {
    await openFixture(page, "ScrollShadow");
    const region = fixture(page, ids.fits);
    expect(await visibleFades(region)).toEqual({});
    // As a loaded image or a style change would do it.
    const style = await page.addStyleTag({
      content: `[data-fixture="${ids.fits}"] .bento-component { min-height: 1000px }`,
    });
    await expect.poll(() => visibleFades(region)).toEqual({ bottom: 64 });
    await style.evaluate((el) => (el as HTMLElement).remove());
    await expect.poll(() => visibleFades(region)).toEqual({});

    // The same for content that was added later.
    await region.locator(".bento-component").evaluate((el) => {
      el.after(Object.assign(document.createElement("p"), { id: "later", textContent: "Later" }));
    });
    await page.addStyleTag({ content: "#later { min-height: 1000px }" });
    await expect.poll(() => visibleFades(region)).toEqual({ bottom: 64 });
  });

  test("keyboard-focused text-only content looks right", async ({ page }) => {
    await openFixture(page, "ScrollShadow");
    await fixture(page, ids.shortFades).getByRole("button", { name: "Action 6" }).focus();
    await page.keyboard.press("Tab");
    await expect(fixture(page, ids.textOnly)).toHaveScreenshot("text-only-focus.png", {
      maxDiffPixels: 20,
    });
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

  test("modal: takes the height left under the header, and scrolls the rest", async ({ page }) => {
    await openFixture(page, "ScrollShadow");
    const modal = modalIn(page, ids.modal);
    const sheet = (await fixture(page, ids.modal).boundingBox())!;
    const box = (await modal.boundingBox())!;
    expect(sheet.height).toBeCloseTo(320, 0);
    expect(box.y + box.height).toBeCloseTo(sheet.y + sheet.height, 0);
    await expect.poll(() => visibleFades(modal)).toEqual({ bottom: 64 });
    await scrollTo(modal, 100);
    await expect.poll(() => visibleFades(modal)).toEqual({ top: 64, bottom: 64 });
    await scrollTo(modal, "end");
    await expect.poll(() => visibleFades(modal)).toEqual({ top: 64 });
    // One that fits is only as tall as its content.
    expect((await fixture(page, ids.modalFits).boundingBox())!.height).toBeLessThan(320);
    expect(await visibleFades(modalIn(page, ids.modalFits))).toEqual({});
  });

  test("modal: is a named keyboard stop while it overflows, with a ring inside its edge", async ({
    page,
  }) => {
    await openFixture(page, "ScrollShadow");
    const stop = page.getByRole("region", { name: "Long story", exact: true });
    // The last stop before it.
    await page.getByRole("region", { name: "Notes", exact: true }).focus();
    await page.keyboard.press("Tab");
    await expect(stop).toBeFocused();
    await expectFocusRing(stop, { inset: true });
    await expect(stop).toHaveCSS("scrollbar-width", "none");
    await expect(stop).toHaveCSS("overscroll-behavior-y", "contain");
    await page.keyboard.press("End");
    await expect.poll(() => visibleFades(modalIn(page, ids.modal))).toEqual({ top: 64 });
    await expect(page.getByRole("region", { name: "Short story", exact: true })).toHaveCount(0);
  });

  test("modal: it and its fades have square corners", async ({ page }) => {
    await openFixture(page, "ScrollShadow");
    const modal = modalIn(page, ids.modal);
    await expect(modal.getByRole("region")).toHaveCSS("border-radius", "0px");
    const fades = modal.locator("[class*='bg-linear-to-']");
    await expect(fades).toHaveCount(2);
    for (const fade of await fades.all()) await expect(fade).toHaveCSS("border-radius", "0px");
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

  for (const [name, top, fades] of [
    ["top", 0, { bottom: 64 }],
    ["middle", 100, { top: 64, bottom: 64 }],
    ["bottom", "end", { top: 64 }],
  ] as const) {
    test(`modal scrolled to the ${name} looks right`, async ({ page }) => {
      await openFixture(page, "ScrollShadow");
      const modal = modalIn(page, ids.modal);
      await scrollTo(modal, top);
      await expect.poll(() => visibleFades(modal)).toEqual(fades);
      await expect(fixture(page, ids.modal)).toHaveScreenshot(`modal-${name}.png`);
    });
  }

  test("modal, keyboard-focused, looks right", async ({ page }) => {
    await openFixture(page, "ScrollShadow");
    await page.getByRole("region", { name: "Notes", exact: true }).focus();
    await page.keyboard.press("Tab");
    await expect(fixture(page, ids.modal)).toHaveScreenshot("modal-focus.png", {
      maxDiffPixels: 20,
    });
  });

  test("modal that fits looks right", async ({ page }) => {
    await openFixture(page, "ScrollShadow");
    await expect(fixture(page, ids.modalFits)).toHaveScreenshot("modal-fits.png");
  });
});

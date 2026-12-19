import { test, expect, type Page } from "@playwright/test";
import { AXE, expectFixtureHasNoNewAxeViolations } from "@e2e/axe-ratchet";
import { fixture, openFixture, RADIUS, TRANSITIONS, transitionOf } from "@e2e/helpers";
import { ids } from "./EdgeFade.fixtures";

/**
 * EdgeFade is decorative: it has no role, name or interaction states. The
 * gradient itself (its color, strength and direction) is covered by the
 * screenshots.
 */

/** The content in fixture `id` and the fade drawn over it. */
function parts(page: Page, id: string) {
  const content = fixture(page, id).getByRole("button", { name: "Content" });
  return { content, fade: content.locator("xpath=following-sibling::*") };
}

/** How far the fade's edges are inside the content's, and its size, in px. */
async function placement(page: Page, id: string) {
  const { content, fade } = parts(page, id);
  const [outer, inner] = [(await content.boundingBox())!, (await fade.boundingBox())!];
  return {
    top: inner.y - outer.y,
    bottom: outer.y + outer.height - (inner.y + inner.height),
    left: inner.x - outer.x,
    right: outer.x + outer.width - (inner.x + inner.width),
    width: inner.width,
    height: inner.height,
  };
}

test.describe("EdgeFade", () => {
  test("spans its side of the container, 64px deep", async ({ page }) => {
    await openFixture(page, "EdgeFade");
    const across = { left: 0, right: 0, height: 64 };
    const along = { top: 0, bottom: 0, width: 64 };
    expect(await placement(page, ids.top)).toMatchObject({ top: 0, ...across });
    expect(await placement(page, ids.bottom)).toMatchObject({ bottom: 0, ...across });
    expect(await placement(page, ids.left)).toMatchObject({ left: 0, ...along });
    expect(await placement(page, ids.right)).toMatchObject({ right: 0, ...along });
  });

  test("is 32px deep at size sm", async ({ page }) => {
    await openFixture(page, "EdgeFade");
    expect(await placement(page, ids.smTop)).toMatchObject({ top: 0, height: 32 });
    expect(await placement(page, ids.smBottom)).toMatchObject({ bottom: 0, height: 32 });
    expect(await placement(page, ids.smLeft)).toMatchObject({ left: 0, width: 32 });
    expect(await placement(page, ids.smRight)).toMatchObject({ right: 0, width: 32 });
  });

  test("is square, or follows a tile's corners on its side", async ({ page }) => {
    await openFixture(page, "EdgeFade");
    const r = RADIUS.tile;
    await expect(parts(page, ids.top).fade).toHaveCSS("border-radius", "0px");
    // Top-left, top-right, bottom-right, bottom-left.
    for (const [id, radius] of [
      [ids.tileTop, `${r} ${r} 0px 0px`],
      [ids.tileBottom, `0px 0px ${r} ${r}`],
      [ids.tileLeft, `${r} 0px 0px ${r}`],
      [ids.tileRight, `0px ${r} ${r} 0px`],
    ]) {
      await expect(parts(page, id).fade).toHaveCSS("border-radius", radius);
    }
  });

  test("shows by default, and fades in and out with `visible`", async ({ page }) => {
    await openFixture(page, "EdgeFade");
    const shown = parts(page, ids.top).fade;
    const hidden = parts(page, ids.hidden).fade;
    await expect(shown).toHaveCSS("opacity", "1");
    await expect(hidden).toHaveCSS("opacity", "0");
    for (const fade of [shown, hidden]) {
      expect(await transitionOf(fade, "opacity")).toEqual(TRANSITIONS.base);
    }
  });

  test("never takes the pointer from the content under it", async ({ page }) => {
    await openFixture(page, "EdgeFade");
    for (const id of Object.values(ids)) {
      const { content, fade } = parts(page, id);
      const outer = (await content.boundingBox())!;
      const { x, y, width, height } = (await fade.boundingBox())!;
      // A trial click checks that nothing else would receive it.
      const position = { x: x - outer.x + width / 2, y: y - outer.y + height / 2 };
      await content.click({ trial: true, position, timeout: 2_000 });
    }
  });

  test("fixtures page has no new axe violations", AXE, async ({ page }, testInfo) => {
    await expectFixtureHasNoNewAxeViolations(page, testInfo, "EdgeFade");
  });

  for (const id of Object.values(ids)) {
    test(`${id} looks right`, async ({ page }) => {
      await openFixture(page, "EdgeFade");
      // The default threshold (0.2) lets a fade at 30% pass for one at 50%.
      await expect(fixture(page, id)).toHaveScreenshot(`${id}.png`, { threshold: 0.02 });
    });
  }
});

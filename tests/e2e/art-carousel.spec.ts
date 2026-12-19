import { test, expect, type Locator, type Page } from "@playwright/test";
import { expectFocusRing, gotoSettled, isMobile, tile } from "./helpers";

/** Page-level checks of the art carousel's Icon Buttons (sections/ArtCarousel.tsx). */

const button = (page: Page, name: string) => page.getByRole("button", { name, exact: true });

/**
 * Expect `control` to be big enough to touch, then focus it and expect the
 * focus ring. Leaves the focus on `control`.
 */
async function focusAndExpectTargetAndRing(control: Locator) {
  const box = (await control.boundingBox())!;
  expect(box.width).toBeGreaterThanOrEqual(24);
  expect(box.height).toBeGreaterThanOrEqual(24);
  await control.focus();
  await expectFocusRing(control);
}

test("Previous and Next step through the artwork and wrap around", async ({ page }, testInfo) => {
  await gotoSettled(page, "/");
  if (isMobile(testInfo)) {
    // Touch devices swipe instead.
    await expect(button(page, "Previous")).toBeHidden();
    await expect(button(page, "Next")).toBeHidden();
    return;
  }
  const artwork = tile(page, "Art").getByRole("img");
  const count = await page.getByRole("button", { name: /^Go to image \d+$/ }).count();
  expect(count).toBeGreaterThan(1);
  await expect(artwork).toHaveAttribute("alt", "Art 1");
  await button(page, "Previous").focus();
  await page.keyboard.press("Enter");
  await expect(artwork).toHaveAttribute("alt", `Art ${count}`);
  await button(page, "Next").click();
  await expect(artwork).toHaveAttribute("alt", "Art 1");
});

test("Previous and Next are 8px in from the artwork's sides, centered", async ({ page }, testInfo) => {
  test.skip(isMobile(testInfo), "the arrows are desktop only");
  await gotoSettled(page, "/");
  const previous = button(page, "Previous");
  const next = button(page, "Next");
  await focusAndExpectTargetAndRing(previous);
  await focusAndExpectTargetAndRing(next);
  const frame = (await tile(page, "Art").getByRole("img").locator("..").boundingBox())!;
  const [left, right] = [(await previous.boundingBox())!, (await next.boundingBox())!];
  expect(left.x - frame.x).toBeCloseTo(8, 0);
  expect(frame.x + frame.width - (right.x + right.width)).toBeCloseTo(8, 0);
  for (const box of [left, right]) {
    expect(box.y + box.height / 2).toBeCloseTo(frame.y + frame.height / 2, 0);
  }
});

test("Close shuts the lightbox", async ({ page }) => {
  await gotoSettled(page, "/");
  await page.getByRole("img", { name: "Art 1" }).click();
  const close = button(page, "Close");
  await focusAndExpectTargetAndRing(close);
  await close.click();
  await expect(close).toHaveCount(0);
});

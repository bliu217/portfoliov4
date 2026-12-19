import { test, expect, type CDPSession, type Locator, type Page } from "@playwright/test";
import { expectFocusRing, gotoSettled, isMobile, tile } from "./helpers";

/** Page-level checks of the art carousel's controls and Lightbox (sections/ArtCarousel.tsx). */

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

test("keyboard only: Enter opens the artwork, Tab stays inside, Escape closes", async ({ page }) => {
  await gotoSettled(page, "/");
  const artwork = button(page, "Enlarge Art 1");
  await focusAndExpectTargetAndRing(artwork);
  await page.keyboard.press("Enter");
  const lightbox = page.getByRole("dialog", { name: "Art 1" });
  await expect(lightbox).toBeVisible();
  const close = lightbox.getByRole("button", { name: "Close" });
  await expect(close).toBeFocused();
  await focusAndExpectTargetAndRing(close);
  for (const key of ["Tab", "Tab", "Shift+Tab", "Shift+Tab"]) {
    await page.keyboard.press(key);
    await expect(close).toBeFocused();
  }
  await page.keyboard.press("Escape");
  await expect(lightbox).toBeHidden();
  await expect(artwork).toBeFocused();
  await expectFocusRing(artwork);
});

test("focus returns to the artwork even if clicking it didn't focus it", async ({ page }) => {
  await gotoSettled(page, "/");
  const artwork = button(page, "Enlarge Art 1");
  // Safari doesn't focus a button on click, and neither does a click from script.
  await artwork.evaluate((el: HTMLElement) => el.click());
  const close = button(page, "Close");
  await expect(close).toBeFocused();
  await close.click();
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(artwork).toBeFocused();
});

/** Drag one finger from `from` to `to`, as a real touch. */
async function swipe(cdp: CDPSession, from: { x: number; y: number }, to: { x: number; y: number }) {
  const send = (type: "touchStart" | "touchMove" | "touchEnd", touchPoints: { x: number; y: number }[]) =>
    cdp.send("Input.dispatchTouchEvent", { type, touchPoints });
  await send("touchStart", [from]);
  for (const step of [0.25, 0.5, 0.75, 1]) {
    await send("touchMove", [
      { x: from.x + (to.x - from.x) * step, y: from.y + (to.y - from.y) * step },
    ]);
  }
  await send("touchEnd", []);
}

test("a swipe changes the artwork without opening it, and it opens on the next Enter", async ({ page }, testInfo) => {
  test.skip(!isMobile(testInfo), "swipes are for touch devices");
  await gotoSettled(page, "/");
  await button(page, "Enlarge Art 1").scrollIntoViewIfNeeded();
  const box = (await button(page, "Enlarge Art 1").boundingBox())!;
  const y = box.y + box.height / 2;
  const cdp = await page.context().newCDPSession(page);
  await swipe(cdp, { x: box.x + box.width * 0.8, y }, { x: box.x + box.width * 0.2, y });
  const second = button(page, "Enlarge Art 2");
  await expect(second).toBeVisible();
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await second.focus();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("dialog", { name: "Art 2" })).toBeVisible();
});

import { test, expect } from "@playwright/test";
import { gotoSettled } from "./helpers";

// A desktop browser whose scrollbar takes up space. Playwright hides scrollbars
// in headless Chromium, and `isMobile` emulates ones that overlay the page, so
// both are turned off. Launch options need their own worker, hence the own file.
test.use({
  launchOptions: { ignoreDefaultArgs: ["--hide-scrollbars"] },
  viewport: { width: 390, height: 844 },
  isMobile: false,
  hasTouch: false,
});

test("the page doesn't scroll sideways at 390px beside a scrollbar that takes up space", async ({
  page,
}) => {
  await gotoSettled(page, "/");
  const { windowWidth, visibleWidth, pageWidth } = await page.evaluate(() => ({
    windowWidth: window.innerWidth,
    visibleWidth: document.documentElement.clientWidth,
    pageWidth: document.documentElement.scrollWidth,
  }));
  expect(windowWidth).toBe(390);
  expect(visibleWidth, "the scrollbar takes up space").toBeLessThan(windowWidth);
  expect(pageWidth).toBeLessThanOrEqual(visibleWidth);
});

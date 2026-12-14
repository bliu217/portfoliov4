import type { Page } from "@playwright/test";

/**
 * Every route in the app. Add new pages here and they automatically get
 * screenshot + axe coverage at both viewports.
 */
export const PAGES = [{ name: "home", path: "/" }] as const;

/**
 * Freeze time before navigation so JS-driven motion (the MostUsedApps
 * requestAnimationFrame marquee) stays at its initial position. CSS animations
 * are handled by `animations: "disabled"` in playwright.config.ts.
 */
export async function freezeClock(page: Page) {
  await page.clock.install({ time: new Date("2026-01-01T00:00:00Z") });
  await page.clock.pauseAt(new Date("2026-01-01T00:00:00Z"));
}

/** Wait until the page is visually settled: fonts, data, and all images. */
export async function settle(page: Page) {
  await page.waitForLoadState("networkidle");
  await page.evaluate(() => document.fonts.ready);
  // next/image lazy-loads offscreen images; force them so full-page shots are complete.
  await page.evaluate(() => {
    document
      .querySelectorAll<HTMLImageElement>('img[loading="lazy"]')
      .forEach((img) => (img.loading = "eager"));
  });
  await page.waitForFunction(() =>
    Array.from(document.images).every((img) => img.complete && img.naturalWidth > 0),
  );
}

export async function gotoSettled(
  page: Page,
  path: string,
  { frozen = true }: { frozen?: boolean } = {},
) {
  // axe relies on timers, so scans pass { frozen: false }.
  if (frozen) await freezeClock(page);
  await page.goto(path);
  await settle(page);
}

import type { Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import type { FixtureName } from "@/fixtures/registry";

/** axe rule tags used by every accessibility scan, page- or component-level. */
export const AXE_TAGS = [
  "wcag2a",
  "wcag2aa",
  "wcag21a",
  "wcag21aa",
  "wcag22aa",
  "best-practice",
] as const;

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

/**
 * Open a component's fixtures page (`/__fixtures/<name>`, rendered from
 * `<Name>.fixtures.tsx`) and wait until it is settled. Only served when the
 * app runs with ENABLE_FIXTURES=1, which playwright.config.ts sets.
 */
export async function openFixture(
  page: Page,
  name: FixtureName,
  options: { frozen?: boolean } = {},
) {
  await gotoSettled(page, `/__fixtures/${name}`, options);
}

/** One rendered variant/state on a fixtures page, by its fixture id. */
export function fixture(page: Page, id: string) {
  return page.locator(`[data-fixture="${id}"]`);
}

/** Axe-scan the current page with AXE_TAGS and return axe's full violation report. */
export async function axeScan(page: Page) {
  const results = await new AxeBuilder({ page }).withTags([...AXE_TAGS]).analyze();
  return results.violations;
}

/** One `"<rule-id> :: <target>"` key per violating element, as a11y-baseline.json stores them. */
export function violationKeys(violations: Awaited<ReturnType<typeof axeScan>>) {
  return violations.flatMap((v) => v.nodes.map((n) => `${v.id} :: ${n.target.join(" ")}`));
}

/** Axe-scan the current page and return its violation keys (expect them to be []). */
export async function axeViolations(page: Page) {
  return violationKeys(await axeScan(page));
}

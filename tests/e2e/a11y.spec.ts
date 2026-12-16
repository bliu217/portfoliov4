import { test } from "@playwright/test";
import { AXE, expectNoNewAxeViolations } from "./axe-ratchet";
import { PAGES, gotoSettled } from "./helpers";

/**
 * Accessibility scan per page per viewport. Known violations are recorded in
 * a11y-baseline.json and described in design-audit.md; see axe-ratchet.ts for
 * how the baseline works. Component fixtures pages are scanned by their own specs.
 */

for (const { name, path: route } of PAGES) {
  test(`${name} page has no new axe violations`, AXE, async ({ page }, testInfo) => {
    await gotoSettled(page, route, { frozen: false });
    await expectNoNewAxeViolations(page, testInfo, "pages", name);
  });
}

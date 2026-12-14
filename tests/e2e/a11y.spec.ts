import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import fs from "node:fs";
import path from "node:path";
import { PAGES, gotoSettled } from "./helpers";

/**
 * Accessibility scan per page per viewport.
 *
 * Known violations are recorded in a11y-baseline.json (and described in
 * design-audit.md) instead of failing the run. The test fails only on a
 * violation (rule + element) that is NOT in the baseline, so the cleanup
 * can't introduce new ones. When you fix a violation, refresh the baseline
 * with `npm run test:a11y:update` so it can't come back.
 */

const BASELINE_FILE = path.join(__dirname, "a11y-baseline.json");
const TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"];

type Baseline = Record<string, string[]>; // "<page>/<project>" -> ["rule-id :: target"]

function readBaseline(): Baseline {
  return fs.existsSync(BASELINE_FILE)
    ? JSON.parse(fs.readFileSync(BASELINE_FILE, "utf8"))
    : {};
}

for (const { name, path: route } of PAGES) {
  test(`${name} page has no new axe violations`, async ({ page }, testInfo) => {
    await gotoSettled(page, route, { frozen: false });
    const results = await new AxeBuilder({ page }).withTags(TAGS).analyze();

    const found = results.violations
      .flatMap((v) => v.nodes.map((n) => `${v.id} :: ${n.target.join(" ")}`))
      .sort();

    // Full report for design-audit.md.
    await testInfo.attach("axe-violations.json", {
      body: JSON.stringify(results.violations, null, 2),
      contentType: "application/json",
    });
    const outDir = path.join(process.cwd(), "test-results", "axe");
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(
      path.join(outDir, `${name}-${testInfo.project.name}.json`),
      JSON.stringify(results.violations, null, 2),
    );

    const key = `${name}/${testInfo.project.name}`;
    // `--update-snapshots` (npm run test:a11y:update) rewrites the baseline.
    const update = ["all", "changed"].includes(testInfo.config.updateSnapshots);
    if (update) {
      // Projects run in parallel workers; merge on write.
      const current = readBaseline();
      current[key] = found;
      const sorted = Object.fromEntries(Object.entries(current).sort());
      fs.writeFileSync(BASELINE_FILE, JSON.stringify(sorted, null, 2) + "\n");
      return;
    }

    const known = new Set(readBaseline()[key] ?? []);
    const newViolations = found.filter((f) => !known.has(f));
    expect(newViolations, "New accessibility violations (see design-audit.md)").toEqual([]);
  });
}

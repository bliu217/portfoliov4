import { expect, type Page, type TestInfo } from "@playwright/test";
import fs from "node:fs";
import path from "node:path";
import type { FixtureName } from "@/fixtures/registry";
import { axeScan, openFixture } from "./helpers";

/**
 * The accessibility ratchet. Known axe violations are recorded in a baseline
 * file instead of failing the run; a scan fails only on a violation
 * (rule + element) that is NOT in the baseline, so a change can't introduce
 * new ones. When you fix a violation, refresh the baselines with
 * `npm run test:a11y:update` so it can't come back.
 *
 * Tag every test that calls these with AXE: the update scripts select on it, so
 * that updating screenshots never rewrites an axe baseline.
 */
export const AXE = { tag: "@axe" } as const;

type Violations = Awaited<ReturnType<typeof axeScan>>;

/** Each scope's baseline file, and how it names the violating elements in it. */
const BASELINES = {
  /** Page-level scans (a11y.spec.ts), described in design-audit.md. */
  pages: { file: path.join(__dirname, "a11y-baseline.json"), keysOf: pageViolationKeys },
  /** Component fixtures pages (src/components/ui/<Name>/<Name>.spec.ts). */
  fixtures: {
    file: path.join(__dirname, "a11y-fixtures-baseline.json"),
    keysOf: fixtureViolationKeys,
  },
} as const;

// "<name>/<project>" -> one entry per violating element, from the scope's keysOf.
type Baseline = Record<string, string[]>;

function readBaseline(file: string): Baseline {
  return fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, "utf8")) : {};
}

/** One `"<rule-id> :: <target>"` key per violating element. */
async function pageViolationKeys(_page: Page, violations: Violations) {
  return violations.flatMap((v) => v.nodes.map((n) => `${v.id} :: ${n.target.join(" ")}`));
}

/**
 * One `"<rule-id> :: <fixture id>"` key per violating element. axe's own
 * targets spell out the component's markup and class names, so they would read
 * as new violations after a refactor that changes nothing for the user.
 */
async function fixtureViolationKeys(page: Page, violations: Violations) {
  const keys = violations.flatMap((v) =>
    v.nodes.map(async ({ target }) => {
      const selector = target.join(" ");
      const id = await page.evaluate(
        (css) => document.querySelector(css)?.closest("[data-fixture]")?.getAttribute("data-fixture"),
        selector,
      );
      return `${v.id} :: ${id ?? selector}`;
    }),
  );
  return Promise.all(keys);
}

/** The entries of `found` that `known` doesn't account for, counting repeats. */
function newEntries(found: string[], known: string[]) {
  const left = [...known];
  return found.filter((entry) => {
    const index = left.indexOf(entry);
    if (index !== -1) left.splice(index, 1);
    return index === -1;
  });
}

/** Axe-scan the current page and fail on violations missing from its baseline. */
export async function expectNoNewAxeViolations(
  page: Page,
  testInfo: TestInfo,
  scope: keyof typeof BASELINES,
  name: string,
) {
  const { file, keysOf } = BASELINES[scope];
  const violations = await axeScan(page);
  const found = (await keysOf(page, violations)).sort();

  // Full report for design-audit.md.
  const report = JSON.stringify(violations, null, 2);
  await testInfo.attach("axe-violations.json", { body: report, contentType: "application/json" });
  const outDir = path.join(process.cwd(), "test-results", "axe");
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, `${name}-${testInfo.project.name}.json`), report);

  const key = `${name}/${testInfo.project.name}`;
  // `--update-snapshots` (npm run test:a11y:update) rewrites the baseline.
  if (["all", "changed"].includes(testInfo.config.updateSnapshots)) {
    // Merge on write. Not safe in parallel, so the script runs one worker.
    const current = readBaseline(file);
    if (found.length > 0) current[key] = found;
    else delete current[key];
    const sorted = Object.fromEntries(Object.entries(current).sort());
    fs.writeFileSync(file, JSON.stringify(sorted, null, 2) + "\n");
    return;
  }

  const newViolations = newEntries(found, readBaseline(file)[key] ?? []);
  expect(newViolations, `New accessibility violations (not in ${path.basename(file)})`).toEqual([]);
}

/** Open a component's fixtures page and check it against the fixtures baseline. */
export async function expectFixtureHasNoNewAxeViolations(
  page: Page,
  testInfo: TestInfo,
  name: FixtureName,
) {
  await openFixture(page, name, { frozen: false });
  await expectNoNewAxeViolations(page, testInfo, "fixtures", name);
}

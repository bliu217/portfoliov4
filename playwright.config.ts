import path from "node:path";
import { defineConfig, devices } from "@playwright/test";

const PORT = Number(process.env.PLAYWRIGHT_PORT ?? 3100);
const baseURL = `http://localhost:${PORT}`;
const CLAUDE_DIR = new RegExp(
  `^${path.join(__dirname, ".claude").replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}[\\\\/]`,
);

/**
 * Two viewports, one engine. Baselines are the reference for
 * "no unintended visual change" â€” see DESIGN.md / design-audit.md.
 *
 * Snapshots are OS-specific (file suffix -win32 / -linux). If CI is added,
 * generate Linux baselines there (or in the Playwright Docker image).
 */
export default defineConfig({
  // Page-level specs live in tests/e2e; component specs sit next to their
  // component in src/components/ui/<Name>/ (DESIGN.md Component rules §4).
  testDir: ".",
  testMatch: ["tests/e2e/**/*.spec.ts", "src/components/ui/**/*.spec.ts"],
  // Agent worktrees nest full repo copies under .claude/worktrees/. Anchored to
  // this folder: a glob would also ignore everything when this checkout is
  // itself one of those worktrees.
  testIgnore: CLAUDE_DIR,
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  reporter: [["list"], ["html", { open: "never" }]],
  snapshotPathTemplate:
    "{testDir}/{testFileDir}/__screenshots__/{testFileName}/{projectName}/{arg}{-snapshotSuffix}{ext}",
  expect: {
    toHaveScreenshot: {
      animations: "disabled",
      caret: "hide",
      // Small tolerance for anti-aliasing noise only.
      maxDiffPixelRatio: 0.002,
    },
  },
  use: {
    baseURL,
    trace: "retain-on-failure",
    colorScheme: "dark",
    reducedMotion: "reduce",
  },
  projects: [
    {
      name: "mobile",
      use: {
        ...devices["Desktop Chrome"],
        viewport: { width: 390, height: 844 },
        deviceScaleFactor: 1,
        isMobile: true,
        hasTouch: true,
      },
    },
    {
      name: "desktop",
      use: {
        ...devices["Desktop Chrome"],
        viewport: { width: 1440, height: 900 },
        deviceScaleFactor: 1,
      },
    },
  ],
  webServer: {
    // Production build: no dev overlay, deterministic output.
    command: `npm run build && npx next start -p ${PORT}`,
    url: baseURL,
    // Serves the test-only /__fixtures/<name> component pages.
    env: { ENABLE_FIXTURES: "1" },
    reuseExistingServer: !process.env.CI,
    timeout: 240_000,
  },
});

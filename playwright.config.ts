import {
  defineConfig,
  devices,
  type PlaywrightTestConfig,
} from "@playwright/test";
import { env } from "./src/core/env";

/** Specs that need no browser: run once in the "api" project, not per browser. */
const NON_BROWSER_TESTS = ["**/Algorithm/**", "**/ApiTest/**"];

/**
 * One config for local and CI. CI mode is turned on by the CI env var
 * (GitHub Actions sets it) or by ci.playwright.config.ts (Jenkins).
 */
export function createConfig({
  ci = !!process.env.CI,
} = {}): PlaywrightTestConfig {
  return defineConfig({
    testDir: "src/tests",
    globalSetup: "./src/core/globalSetup.ts",
    snapshotPathTemplate: "src/tests/snapshots/{testFilePath}/{testName}{ext}",

    timeout: 60_000,
    expect: {
      timeout: 10_000,
      toHaveScreenshot: { maxDiffPixelRatio: 0.01 },
    },

    fullyParallel: true,
    forbidOnly: ci,
    retries: ci ? 1 : 0,
    workers: ci ? 2 : undefined, // local: half of the CPU cores

    reporter: [
      [ci ? "line" : "list"],
      ["html", { open: "never" }],
      ["allure-playwright"],
    ],

    use: {
      baseURL: env.saucedemoUrl,
      headless: true, // use `npm run test:headed` / --headed to watch locally
      actionTimeout: 15_000,
      navigationTimeout: 30_000,
      trace: ci ? "on-first-retry" : "retain-on-failure",
      screenshot: "only-on-failure",
      // Recording video for every test is expensive; only keep what helps debugging.
      video: ci ? "on-first-retry" : "retain-on-failure",
    },

    projects: [
      {
        name: "api",
        testMatch: NON_BROWSER_TESTS,
      },
      {
        name: "chromium",
        testIgnore: NON_BROWSER_TESTS,
        use: { ...devices["Desktop Chrome"] },
      },
      {
        name: "firefox",
        testIgnore: NON_BROWSER_TESTS,
        use: { ...devices["Desktop Firefox"] },
      },
      {
        name: "webkit",
        testIgnore: NON_BROWSER_TESTS,
        use: { ...devices["Desktop Safari"] },
      },
    ],
  });
}

export default createConfig();

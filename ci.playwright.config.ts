import { createConfig } from "./playwright.config";

/**
 * CI config (used by Jenkins and the GitHub workflows via `-c ci.playwright.config.ts`).
 * Same settings as playwright.config.ts, with CI mode forced on even when the
 * CI env var is not set (e.g. on Jenkins).
 */
export default createConfig({ ci: true });

import { chromium } from "@playwright/test";
import fs from "fs";
import path from "path";
import { env } from "./env";
import { USERS } from "./sharedUserData";
import { SignInPage } from "../pages/Saucedemo/SignInPage";

/**
 * Logs every Saucedemo user in ONCE (in parallel) and saves the storage state
 * to src/.auth/<user>.json so tests can skip the UI login.
 */
async function setUpAuthStates() {
  const browser = await chromium.launch();
  try {
    await Promise.all(
      Object.entries(USERS).map(async ([key, user]) => {
        const context = await browser.newContext({ baseURL: env.saucedemoUrl });
        try {
          const page = await context.newPage();
          const signInPage = new SignInPage(page);
          await signInPage.goTo();
          await signInPage.loginSwagLabs(user.username, user.password);

          if (user.canLogin) {
            await page.waitForURL(/inventory\.html/);
          } else {
            await signInPage.errorMessage.waitFor();
          }

          const state = await context.storageState();
          // Saucedemo's session cookie expires after ~10 minutes, which breaks
          // long runs. Turn it into a session cookie so it lives for the whole run.
          state.cookies = state.cookies.map((c) => ({ ...c, expires: -1 }));

          fs.mkdirSync(path.dirname(user.storageState), { recursive: true });
          fs.writeFileSync(user.storageState, JSON.stringify(state, null, 2));
          console.info(`[globalSetup] saved auth state for ${key}`);
        } finally {
          await context.close();
        }
      }),
    );
  } finally {
    await browser.close();
  }
}

async function globalSetup() {
  // PWDEBUG: reuse existing auth files. SKIP_AUTH_SETUP=1: tests that don't need Saucedemo.
  if (process.env.PWDEBUG || process.env.SKIP_AUTH_SETUP) return;
  await setUpAuthStates();
}

export default globalSetup;

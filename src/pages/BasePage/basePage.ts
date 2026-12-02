import { Page, Locator } from "@playwright/test";
import { setPage } from "./pageUtil";

export default abstract class BasePage {
  readonly browserPage: Page;

  constructor(browserPage: Page) {
    this.browserPage = browserPage;
    // Registers the current page for helpers that use getPage() (assertUtils).
    // Safe because each worker runs one test at a time.
    setPage(browserPage);
  }

  async goTo(url: string) {
    await this.browserPage.goto(url);
  }

  locator(selector: string): Locator {
    return this.browserPage.locator(selector);
  }
}

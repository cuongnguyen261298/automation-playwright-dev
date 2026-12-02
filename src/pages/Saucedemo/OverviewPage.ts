import { Page } from "@playwright/test";
import BasePage from "../BasePage/basePage";

export class OverviewPage extends BasePage {
  readonly btnFinish = this.browserPage.locator("#finish");

  constructor(browserPage: Page) {
    super(browserPage);
  }

  async goTo(url = "/checkout-step-two.html") {
    await this.browserPage.goto(url);
  }

  async clickFinish() {
    await this.btnFinish.click();
  }
}

import { Page } from "@playwright/test";
import BasePage from "../BasePage/basePage";

export class CompletePage extends BasePage {
  readonly btnBackHome = this.browserPage.locator("#back-to-products");
  readonly txtOrdered = this.browserPage.getByText("Thank you for your order!");

  constructor(browserPage: Page) {
    super(browserPage);
  }

  async goTo(url = "/checkout-complete.html") {
    await this.browserPage.goto(url);
  }

  async clickBackHome() {
    await this.btnBackHome.click();
  }
}

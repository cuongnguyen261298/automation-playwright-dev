import { Page } from "@playwright/test";
import BasePage from "../BasePage/basePage";

export class CartPage extends BasePage {
  readonly btnCheckOut = this.browserPage.locator("#checkout");

  constructor(browserPage: Page) {
    super(browserPage);
  }

  async goTo(url = "/cart.html") {
    await this.browserPage.goto(url);
  }

  async clickCheckoutYourCart() {
    await this.btnCheckOut.click();
  }
}

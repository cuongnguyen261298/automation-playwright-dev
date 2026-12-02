import { Page } from "@playwright/test";
import BasePage from "../BasePage/basePage";

interface Information {
  firstName: string;
  lastName: string;
  postalCode: string;
}

export class InformationPage extends BasePage {
  readonly firstNameLocator = this.browserPage.locator("#first-name");
  readonly lastNameLocator = this.browserPage.locator("#last-name");
  readonly postalCodeLocator = this.browserPage.locator("#postal-code");
  readonly btnContinue = this.browserPage.locator("#continue");

  constructor(browserPage: Page) {
    super(browserPage);
  }

  async goTo(url = "/checkout-step-one.html") {
    await this.browserPage.goto(url);
  }

  async checkOutYourInformation({
    firstName,
    lastName,
    postalCode,
  }: Information) {
    // fill() already waits for each input to be editable: no fixed sleeps needed.
    await this.firstNameLocator.fill(firstName);
    await this.lastNameLocator.fill(lastName);
    await this.postalCodeLocator.fill(postalCode);
    await this.btnContinue.click();
  }
}

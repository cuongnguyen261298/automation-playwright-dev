import { Page } from "@playwright/test";
import BasePage from "../BasePage/basePage";
import { UserCredential, SharedUserData } from "../../core/sharedUserData";

export class SignInPage extends BasePage {
  readonly userName = this.browserPage.locator("#user-name");
  readonly passWord = this.browserPage.locator("#password");
  readonly btnLogin = this.browserPage.locator("#login-button");
  readonly errorMessage = this.browserPage.locator('[data-test="error"]');

  constructor(browserPage: Page) {
    super(browserPage);
  }

  /** Relative to baseURL (SAUCEDEMO_URL). */
  async goTo(url = "/") {
    await this.browserPage.goto(url);
  }

  async signInWith(account: UserCredential) {
    const [userName, passWord] = SharedUserData.accountMap.get(account) ?? [
      "standard_user",
      "secret_sauce",
    ];
    await this.loginSwagLabs(userName, passWord);
  }

  /**
   * Fills the form and clicks Login. Callers assert the outcome
   * (URL for a successful login, errorMessage for a refused one).
   */
  async loginSwagLabs(userName: string, passWord: string) {
    await this.userName.fill(userName);
    await this.passWord.fill(passWord);
    await this.btnLogin.click();
  }
}

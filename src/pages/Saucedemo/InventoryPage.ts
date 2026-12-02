import { Page } from "@playwright/test";
import BasePage from "../BasePage/basePage";

/** "Sauce Labs Bolt T-Shirt" -> "sauce-labs-bolt-t-shirt" (Saucedemo's button id suffix). */
const toProductSlug = (productName: string) =>
  productName.trim().toLowerCase().replace(/\s+/g, "-");

export class InventoryPage extends BasePage {
  readonly cartBadgeLocator = this.browserPage.locator(
    '[data-test="shopping-cart-badge"]',
  );
  readonly burgerMenuLocator = this.browserPage.locator(
    "#react-burger-menu-btn",
  );
  readonly resetAppStateLocator = this.browserPage.locator(
    "#reset_sidebar_link",
  );
  readonly shopCartLocator = this.browserPage.locator(
    "#shopping_cart_container",
  );

  constructor(browserPage: Page) {
    super(browserPage);
  }

  async goTo(url = "/inventory.html") {
    await this.browserPage.goto(url);
  }

  getBtnAddtoCartLocator = (productSlug: string) =>
    this.browserPage.locator(`[id="add-to-cart-${productSlug}"]`);

  async resetAppState() {
    await this.burgerMenuLocator.click();
    await this.resetAppStateLocator.click();
  }

  async addtoCartWithProductName(productNames: string | string[]) {
    const products = Array.isArray(productNames)
      ? productNames
      : [productNames];
    for (const name of products) {
      await this.getBtnAddtoCartLocator(toProductSlug(name)).click();
    }
  }

  async gotoShopCart() {
    await this.shopCartLocator.click();
  }
}

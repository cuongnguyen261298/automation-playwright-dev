import { test } from "../../core/baseTest";
import { UserCredential } from "../../core/sharedUserData";
import {
  verifyElementExist,
  verifyElementHaveText,
} from "../../utils/assertUtils";
import { Information } from "../../constants/Saucedemo";

const users = [
  {
    name: "Standard User",
    account: UserCredential.STANDARD_USER,
    productAddToCart: [
      "Sauce Labs Backpack",
      "Sauce Labs Bike Light",
      "Sauce Labs Fleece Jacket",
      "Sauce Labs Bolt T-Shirt",
    ],
  },
  {
    name: "Problem user",
    account: UserCredential.PROBLEM_USER,
    productAddToCart: ["Sauce Labs Backpack", "Sauce Labs Bike Light"],
  },
  {
    name: "Error user",
    account: UserCredential.ERROR_USER,
    productAddToCart: ["Sauce Labs Backpack"],
  },
  {
    name: "Visual user",
    account: UserCredential.VISUAL_USER,
    productAddToCart: [
      "Sauce Labs Backpack",
      "Sauce Labs Bike Light",
      "Sauce Labs Bolt T-Shirt",
    ],
  },
];

// Every test gets a fresh browser context (empty cart from the saved session),
// so no reset / "back home" clean-up steps are needed after each test.
for (const { name, account, productAddToCart } of users) {
  test.describe(`Add to cart suite > user: ${name}`, () => {
    test.use({ storageState: account });

    test(`should add product list via storage with ${name}`, async ({
      inventoryPage,
    }) => {
      await inventoryPage.goTo();
      await inventoryPage.addtoCartWithProductName(productAddToCart);
      await verifyElementHaveText(
        inventoryPage.cartBadgeLocator,
        String(productAddToCart.length),
      );
    });
  });
}

for (const { name, account, productAddToCart } of users) {
  test.describe(`Order suite > user: ${name}`, () => {
    test.use({ storageState: account });
    test.skip(
      account === UserCredential.PROBLEM_USER ||
        account === UserCredential.ERROR_USER,
      `Known checkout bugs for ${name}`,
    );

    test(`should order successful with ${name}`, async ({
      inventoryPage,
      cartPage,
      informationPage,
      overviewPage,
      completePage,
    }) => {
      await inventoryPage.goTo();
      await inventoryPage.addtoCartWithProductName(productAddToCart);
      await inventoryPage.gotoShopCart();
      await cartPage.clickCheckoutYourCart();
      await informationPage.checkOutYourInformation({
        firstName: Information.FIRST_NAME,
        lastName: Information.LAST_NAME,
        postalCode: Information.POSTAL_CODE,
      });
      await overviewPage.clickFinish();
      await verifyElementExist(completePage.txtOrdered);
    });
  });
}

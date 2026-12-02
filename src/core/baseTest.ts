import { test as baseTest } from "@playwright/test";
import { SignInPage } from "../pages/Saucedemo/SignInPage";
import { InventoryPage } from "../pages/Saucedemo/InventoryPage";
import { CartPage } from "../pages/Saucedemo/CartPage";
import { InformationPage } from "../pages/Saucedemo/InformationPage";
import { OverviewPage } from "../pages/Saucedemo/OverviewPage";
import { CompletePage } from "../pages/Saucedemo/CompletePage";
import { OnlineCalculatorPage } from "../pages/GUI-Automation/OnlineCalculatorPage";
import { PracticeUploadPage } from "../pages/PracticeExpand/PracticeUploadPage";
import { JsonPlaceHolder } from "../pages/Jsonplaceholder/Users";

type Pages = {
  signInPage: SignInPage;
  onlineCalculatorPage: OnlineCalculatorPage;
  inventoryPage: InventoryPage;
  cartPage: CartPage;
  informationPage: InformationPage;
  overviewPage: OverviewPage;
  completePage: CompletePage;
  practiceUploadPage: PracticeUploadPage;
  jsonPlaceHolder: JsonPlaceHolder;
};

// Fixtures are lazy: a page object is only created when a test asks for it.
// Playwright closes the page/context after each test automatically.
export const test = baseTest.extend<Pages>({
  signInPage: async ({ page }, use) => use(new SignInPage(page)),
  inventoryPage: async ({ page }, use) => use(new InventoryPage(page)),
  cartPage: async ({ page }, use) => use(new CartPage(page)),
  informationPage: async ({ page }, use) => use(new InformationPage(page)),
  overviewPage: async ({ page }, use) => use(new OverviewPage(page)),
  completePage: async ({ page }, use) => use(new CompletePage(page)),
  onlineCalculatorPage: async ({ page }, use) =>
    use(new OnlineCalculatorPage(page)),
  practiceUploadPage: async ({ page }, use) =>
    use(new PracticeUploadPage(page)),
  // API-only fixture: uses `request`, so no browser page is opened.
  jsonPlaceHolder: async ({ request }, use) =>
    use(new JsonPlaceHolder(request)),
});

export { expect } from "@playwright/test";

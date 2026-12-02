import fs from "fs";
import path from "path";
import { test, expect } from "../../core/baseTest";
import { verifyElementExist, verifyToHaveURL } from "../../utils/assertUtils";
import { USERS, UserCredential } from "../../core/sharedUserData";

/**
 * Parse Saucedemo_account.csv -> [{ username, password }].
 * The CSV has no header row; each line is: username,password
 */
function loadAccountsFromCsv(csvPath: string) {
  return fs
    .readFileSync(csvPath, "utf-8")
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const [username, password] = line.split(",");
      return { username, password };
    });
}

const accounts = loadAccountsFromCsv(
  path.resolve(process.cwd(), "src/testData/Saucedemo_account.csv"),
);
const lockedOutUser = USERS.LOCKED_OUT_USER.username;

//-- CSV data: real UI login (no saved session) --//
test.describe("Login suite with Saucedemo_account.csv >", () => {
  for (const { username, password } of accounts) {
    const shouldFail = username === lockedOutUser;

    test(`should ${shouldFail ? "be refused" : "login successfully"} for ${username}`, async ({
      page,
      signInPage,
    }) => {
      await signInPage.goTo();
      await signInPage.loginSwagLabs(username, password);

      if (shouldFail) {
        await expect(signInPage.errorMessage).toContainText("locked out");
      } else {
        await expect(page).toHaveURL(/inventory\.html/);
        await verifyElementExist(page.locator("#header_container"));
      }
    });
  }
});

//-- Object data: reuse the session saved by globalSetup --//
const users = [
  { name: "Standard User", account: UserCredential.STANDARD_USER },
  { name: "Problem User", account: UserCredential.PROBLEM_USER },
  { name: "Error User", account: UserCredential.ERROR_USER },
  { name: "Visual User", account: UserCredential.VISUAL_USER },
];

for (const { name, account } of users) {
  test.describe(`Login suite with Object data > user: ${name}`, () => {
    test.use({ storageState: account });

    test(`should login successful ${name}`, async ({ page, inventoryPage }) => {
      await inventoryPage.goTo();
      await verifyToHaveURL(page, "/inventory.html");
    });
  });
}

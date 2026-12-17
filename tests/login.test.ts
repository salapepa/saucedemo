import { invalidLogins } from "../data/datasets";
import { PASSWORD, users } from "../data/users";
import { test } from "../fixtures/app.fixture";

test.describe("Login", () => {
  test("standard_user logs in and sees the catalog", { tag: "@smoke" }, async ({ app }) => {
    await app.loginPage.login(users.standard, PASSWORD);

    await app.inventoryPage.verifyOpened();
    await app.inventoryPage.verifyProductCount(6);
  });

  test("locked_out_user is rejected and cannot open the catalog", async ({ app }) => {
    await app.loginPage.login(users.lockedOut, PASSWORD);
    await app.loginPage.verifyRejected("Sorry, this user has been locked out.");

    await app.inventoryPage.openDirectly();

    await app.loginPage.verifyRejected("You can only access '/inventory.html' when you are logged in.");
    await app.inventoryPage.verifyProductCount(0);
  });
});

test.describe("Login with invalid data", () => {
  for (const { title, username, password, error } of invalidLogins) {
    test(`login is rejected: ${title}`, async ({ app }) => {
      await app.loginPage.login(username, password);

      await app.loginPage.verifyRejected(error);
    });
  }
});

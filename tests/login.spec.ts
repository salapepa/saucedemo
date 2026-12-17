import { PASSWORD, users } from "../data/users";
import { expect, test } from "../fixtures/app.fixture";

test.describe("Login", () => {
  test("standard_user logs in and sees the catalog", { tag: "@smoke" }, async ({ app, page }) => {
    await app.loginPage.login(users.standard, PASSWORD);

    await expect(page).toHaveURL("/inventory.html");
    await expect(app.header.title).toHaveText("Products");
    await expect(app.inventoryPage.items).toHaveCount(6);
  });

  test("locked_out_user is rejected and cannot open the catalog", async ({ app, page }) => {
    await app.loginPage.login(users.lockedOut, PASSWORD);
    await expect(app.loginPage.error).toContainText("Sorry, this user has been locked out.");

    await app.inventoryPage.openDirectly();

    await expect(app.loginPage.error).toContainText("You can only access '/inventory.html' when you are logged in.");
    await expect(page).toHaveURL("/");
    await expect(app.inventoryPage.items).toHaveCount(0);
  });

  const invalidLogins = [
    { title: "wrong password", username: users.standard, password: "wrong", error: "Username and password do not match any user in this service" },
    { title: "unknown user", username: "unknown_user", password: PASSWORD, error: "Username and password do not match any user in this service" },
    { title: "empty username", username: "", password: PASSWORD, error: "Username is required" },
    { title: "empty password", username: users.standard, password: "", error: "Password is required" },
  ];

  for (const { title, username, password, error } of invalidLogins) {
    test(`login is rejected: ${title}`, async ({ app, page }) => {
      await app.loginPage.login(username, password);

      await expect(app.loginPage.error).toContainText(error);
      await expect(page).toHaveURL("/");
    });
  }
});

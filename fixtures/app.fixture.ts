import { test as base } from "@playwright/test";
import { PASSWORD, users } from "../data/users";
import { App } from "../pages/app";

type Fixtures = {
  app: App;
  shop: App; // already logged in as standard_user
};

export const test = base.extend<Fixtures>({
  app: async ({ page }, use) => {
    const app = new App(page);
    await app.loginPage.open();
    await use(app);
  },
  shop: async ({ app }, use) => {
    await app.loginPage.login(users.standard, PASSWORD);
    await app.inventoryPage.verifyOpened();
    await use(app);
  },
});

import { test as base, expect } from "@playwright/test";
import { PASSWORD, users } from "../data/users";
import { App } from "../pages/app";

type Fixtures = {
  /** The app, opened on the login page. */
  app: App;
  /** The app with standard_user logged in and the catalog open. */
  shop: App;
};

export const test = base.extend<Fixtures>({
  app: async ({ page }, use) => {
    const app = new App(page);
    await app.loginPage.open();
    await use(app);
  },
  shop: async ({ app }, use) => {
    await app.loginPage.login(users.standard, PASSWORD);
    await expect(app.header.title).toHaveText("Products");
    await use(app);
  },
});

export { expect };

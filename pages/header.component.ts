import { expect } from "@playwright/test";
import { Step } from "../decorators/step.decorator";
import { BasePage } from "./base.page";

export class Header extends BasePage {
  private readonly cartLink = this.page.getByTestId("shopping-cart-link");
  // not in the DOM when the cart is empty
  private readonly cartBadge = this.page.getByTestId("shopping-cart-badge");

  @Step("Open the cart")
  async openCart() {
    await this.cartLink.click();
  }

  @Step("Log out")
  async logout() {
    await this.page.getByRole("button", { name: "Open Menu" }).click();
    await this.page.getByTestId("logout-sidebar-link").click();
  }

  @Step("Verify {0} item(s) on the cart icon")
  async verifyCartCount(count: number) {
    await expect(this.cartBadge).toHaveText(String(count));
  }

  @Step("Verify no items on the cart icon")
  async verifyCartEmpty() {
    await expect(this.cartBadge).toHaveCount(0);
  }
}

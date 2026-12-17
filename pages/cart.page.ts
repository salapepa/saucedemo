import { expect } from "@playwright/test";
import { Step } from "../decorators/step.decorator";
import { BasePage } from "./base.page";

export class CartPage extends BasePage {
  private readonly items = this.page.getByTestId("inventory-item");
  private readonly itemNames = this.page.getByTestId("inventory-item-name");
  private readonly checkoutButton = this.page.getByTestId("checkout");

  @Step("Remove \"{0}\" from the cart")
  async remove(productName: string) {
    await this.items
      .filter({ has: this.page.getByText(productName, { exact: true }) })
      .getByRole("button", { name: "Remove", exact: true })
      .click();
  }

  @Step("Go to checkout")
  async checkout() {
    await this.checkoutButton.click();
  }

  @Step("Verify products in the cart: {0}")
  async verifyProducts(productNames: string[]) {
    await expect(this.itemNames).toHaveText(productNames);
  }

  @Step("Verify the cart page is open")
  async verifyOpened() {
    await expect(this.checkoutButton).toBeVisible();
  }

  @Step("Verify checkout is unavailable")
  async verifyCheckoutUnavailable() {
    await expect(this.checkoutButton).toBeDisabled();
  }
}

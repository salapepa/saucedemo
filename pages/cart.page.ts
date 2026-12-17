import { Step } from "../decorators/step.decorator";
import { BasePage } from "./base.page";

export class CartPage extends BasePage {
  readonly itemNames = this.page.getByTestId("inventory-item-name");
  readonly checkoutButton = this.page.getByTestId("checkout");

  @Step("Remove \"{0}\" from the cart")
  async remove(productName: string) {
    await this.page
      .getByTestId("inventory-item")
      .filter({ has: this.page.getByText(productName, { exact: true }) })
      .getByRole("button", { name: "Remove", exact: true })
      .click();
  }

  @Step("Go to checkout")
  async checkout() {
    await this.checkoutButton.click();
  }
}

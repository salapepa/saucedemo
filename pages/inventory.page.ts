import { Step } from "../decorators/step.decorator";
import { BasePage } from "./base.page";

export class InventoryPage extends BasePage {
  readonly items = this.page.getByTestId("inventory-item");

  /** Opens the catalog by URL, without going through the login form. */
  @Step("Open the catalog by direct URL")
  async openDirectly() {
    // The site answers deep links with HTTP 404 and then redirects in the browser,
    // so we wait only for the first response and leave the rest to the assertions.
    await this.page.goto("/inventory.html", { waitUntil: "commit" });
  }

  @Step("Add \"{0}\" to the cart")
  async addToCart(productName: string) {
    await this.item(productName).getByRole("button", { name: "Add to cart", exact: true }).click();
  }

  private item(productName: string) {
    return this.items.filter({ has: this.page.getByText(productName, { exact: true }) });
  }
}

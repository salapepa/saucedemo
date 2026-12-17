import { expect } from "@playwright/test";
import { Step } from "../decorators/step.decorator";
import { BasePage } from "./base.page";

export class InventoryPage extends BasePage {
  private readonly title = this.page.getByTestId("title");
  private readonly items = this.page.getByTestId("inventory-item");

  @Step("Open the catalog by direct URL")
  async openDirectly() {
    // direct links return 404 first, then the page redirects
    await this.page.goto("/inventory.html", { waitUntil: "commit" });
  }

  @Step("Add \"{0}\" to the cart")
  async addToCart(productName: string) {
    await this.item(productName).getByRole("button", { name: "Add to cart", exact: true }).click();
  }

  @Step("Verify the catalog is open")
  async verifyOpened() {
    await expect(this.page).toHaveURL("/inventory.html");
    await expect(this.title).toHaveText("Products");
  }

  @Step("Verify {0} products in the catalog")
  async verifyProductCount(count: number) {
    await expect(this.items).toHaveCount(count);
  }

  private item(productName: string) {
    return this.items.filter({ has: this.page.getByText(productName, { exact: true }) });
  }
}

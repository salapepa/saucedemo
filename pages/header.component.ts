import { Step } from "../decorators/step.decorator";
import { BasePage } from "./base.page";

export class Header extends BasePage {
  readonly title = this.page.getByTestId("title");
  /** Rendered only when the cart has at least one item. */
  readonly cartBadge = this.page.getByTestId("shopping-cart-badge");
  private readonly cartLink = this.page.getByTestId("shopping-cart-link");

  @Step("Open the cart")
  async openCart() {
    await this.cartLink.click();
  }

  @Step("Log out")
  async logout() {
    await this.page.getByRole("button", { name: "Open Menu" }).click();
    await this.page.getByTestId("logout-sidebar-link").click();
  }
}

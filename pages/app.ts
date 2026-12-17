import { BasePage } from "./base.page";
import { CartPage } from "./cart.page";
import { CheckoutPage } from "./checkout.page";
import { Header } from "./header.component";
import { InventoryPage } from "./inventory.page";
import { LoginPage } from "./login.page";

/** Single entry point to all pages. */
export class App extends BasePage {
  readonly loginPage = new LoginPage(this.page);
  readonly header = new Header(this.page);
  readonly inventoryPage = new InventoryPage(this.page);
  readonly cartPage = new CartPage(this.page);
  readonly checkoutPage = new CheckoutPage(this.page);
}

import type { Customer } from "../data/customer";
import { Step } from "../decorators/step.decorator";
import { BasePage } from "./base.page";

/** The three checkout steps: customer information, overview and confirmation. */
export class CheckoutPage extends BasePage {
  readonly firstName = this.page.getByTestId("firstName");
  readonly lastName = this.page.getByTestId("lastName");
  readonly postalCode = this.page.getByTestId("postalCode");
  readonly error = this.page.getByTestId("error");

  readonly itemNames = this.page.getByTestId("inventory-item-name");
  readonly subtotal = this.page.getByTestId("subtotal-label");
  readonly tax = this.page.getByTestId("tax-label");
  readonly total = this.page.getByTestId("total-label");

  readonly confirmation = this.page.getByTestId("complete-header");

  @Step("Fill in the customer information")
  async fillCustomer(customer: Customer) {
    await this.firstName.fill(customer.firstName);
    await this.lastName.fill(customer.lastName);
    await this.postalCode.fill(customer.postalCode);
  }

  @Step("Continue to the order overview")
  async continue() {
    await this.page.getByTestId("continue").click();
  }

  @Step("Finish the order")
  async finish() {
    await this.page.getByTestId("finish").click();
  }
}

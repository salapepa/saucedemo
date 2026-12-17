import { expect } from "@playwright/test";
import type { Customer } from "../data/customer";
import { Step } from "../decorators/step.decorator";
import { BasePage } from "./base.page";

export class CheckoutPage extends BasePage {
  private readonly firstName = this.page.getByTestId("firstName");
  private readonly lastName = this.page.getByTestId("lastName");
  private readonly postalCode = this.page.getByTestId("postalCode");
  private readonly error = this.page.getByTestId("error");

  private readonly itemNames = this.page.getByTestId("inventory-item-name");
  private readonly subtotal = this.page.getByTestId("subtotal-label");
  private readonly tax = this.page.getByTestId("tax-label");
  private readonly total = this.page.getByTestId("total-label");

  private readonly confirmation = this.page.getByTestId("complete-header");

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

  @Step("Verify the last name \"{0}\"")
  async verifyLastName(lastName: string) {
    await expect(this.lastName).toHaveValue(lastName);
  }

  @Step("Verify the form stays open with the error \"{0}\"")
  async verifyFormError(error: string) {
    await expect(this.error).toContainText(error);
    await expect(this.page).toHaveURL("/checkout-step-one.html");
  }

  @Step("Verify products in the order: {0}")
  async verifyProducts(productNames: string[]) {
    await expect(this.itemNames).toHaveText(productNames);
  }

  @Step("Verify item total {0}")
  async verifySubtotal(amount: string) {
    await expect(this.subtotal).toHaveText(`Item total: ${amount}`);
  }

  @Step("Verify tax {0}")
  async verifyTax(amount: string) {
    await expect(this.tax).toHaveText(`Tax: ${amount}`);
  }

  @Step("Verify total {0}")
  async verifyTotal(amount: string) {
    await expect(this.total).toHaveText(`Total: ${amount}`);
  }

  @Step("Verify the order is confirmed")
  async verifyOrderConfirmed() {
    await expect(this.page).toHaveURL("/checkout-complete.html");
    await expect(this.confirmation).toHaveText("Thank you for your order!");
  }
}

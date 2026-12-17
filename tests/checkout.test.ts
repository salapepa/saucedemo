import { customer } from "../data/customer";
import { requiredCheckoutFields } from "../data/datasets";
import { orderTotals, products } from "../data/products";
import { test } from "../fixtures/app.fixture";

test.describe("Checkout", () => {
  test("standard_user buys two products", { tag: "@smoke" }, async ({ shop }) => {
    const order = [products.backpack, products.bikeLight];
    const totals = orderTotals(order);

    for (const product of order) await shop.inventoryPage.addToCart(product.name);
    await shop.header.openCart();
    await shop.cartPage.checkout();
    await shop.checkoutPage.fillCustomer(customer);
    await shop.checkoutPage.continue();

    await shop.checkoutPage.verifyProducts(order.map((product) => product.name));
    await shop.checkoutPage.verifySubtotal(totals.subtotal);
    await shop.checkoutPage.verifyTax(totals.tax);
    await shop.checkoutPage.verifyTotal(totals.total);

    await shop.checkoutPage.finish();

    await shop.checkoutPage.verifyOrderConfirmed();
    await shop.header.verifyCartEmpty();
  });
});

test.describe("Checkout with a missing required field", () => {
  for (const { field, error } of requiredCheckoutFields) {
    test(`order cannot continue without ${field}`, async ({ shop }) => {
      await shop.inventoryPage.addToCart(products.backpack.name);
      await shop.header.openCart();
      await shop.cartPage.checkout();
      await shop.checkoutPage.fillCustomer({ ...customer, [field]: "" });
      await shop.checkoutPage.continue();

      await shop.checkoutPage.verifyFormError(error);
    });
  }
});

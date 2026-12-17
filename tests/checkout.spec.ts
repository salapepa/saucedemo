import { customer } from "../data/customer";
import { orderTotals, products } from "../data/products";
import { expect, test } from "../fixtures/app.fixture";

test.describe("Checkout", () => {
  test("standard_user buys two products", { tag: "@smoke" }, async ({ shop, page }) => {
    const order = [products.backpack, products.bikeLight];
    const expected = orderTotals(order);

    for (const product of order) await shop.inventoryPage.addToCart(product.name);
    await shop.header.openCart();
    await shop.cartPage.checkout();
    await shop.checkoutPage.fillCustomer(customer);
    await shop.checkoutPage.continue();

    await expect(shop.checkoutPage.itemNames).toHaveText(order.map((product) => product.name));
    await expect(shop.checkoutPage.subtotal).toHaveText(`Item total: ${expected.subtotal}`);
    await expect(shop.checkoutPage.tax).toHaveText(`Tax: ${expected.tax}`);
    await expect(shop.checkoutPage.total).toHaveText(`Total: ${expected.total}`);

    await shop.checkoutPage.finish();

    await expect(page).toHaveURL("/checkout-complete.html");
    await expect(shop.checkoutPage.confirmation).toHaveText("Thank you for your order!");
    await expect(shop.header.cartBadge).toHaveCount(0);
  });

  const requiredFields = [
    { field: "firstName", error: "First Name is required" },
    { field: "lastName", error: "Last Name is required" },
    { field: "postalCode", error: "Postal Code is required" },
  ] as const;

  for (const { field, error } of requiredFields) {
    test(`order cannot continue without ${field}`, async ({ shop, page }) => {
      await shop.inventoryPage.addToCart(products.backpack.name);
      await shop.header.openCart();
      await shop.cartPage.checkout();
      await shop.checkoutPage.fillCustomer({ ...customer, [field]: "" });
      await shop.checkoutPage.continue();

      await expect(shop.checkoutPage.error).toContainText(error);
      await expect(page).toHaveURL("/checkout-step-one.html");
    });
  }
});

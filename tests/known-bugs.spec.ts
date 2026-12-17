import { customer } from "../data/customer";
import { orderTotals, products } from "../data/products";
import { PASSWORD, users } from "../data/users";
import { expect, test } from "../fixtures/app.fixture";

/**
 * Each test describes the correct behaviour and is expected to fail until the bug is fixed.
 * When that happens, Playwright reports "Expected to fail, but passed": remove test.fail() then.
 *
 * test.fail() is called right before the last assertion on purpose. If an earlier step breaks,
 * the test fails for real instead of being hidden behind the known bug.
 */
test.describe("Known bugs", () => {
  test("BUG-01: checkout is not available for an empty cart", async ({ shop }) => {
    await shop.header.openCart();
    await expect(shop.cartPage.checkoutButton).toBeVisible();

    test.fail(true, "BUG-01: an order can be placed with an empty cart");
    await expect(shop.cartPage.checkoutButton).toBeDisabled();
  });

  test("BUG-02: item total is shown with two decimals", async ({ shop }) => {
    const order = [products.fleeceJacket, products.onesie];
    for (const product of order) await shop.inventoryPage.addToCart(product.name);
    await shop.header.openCart();
    await shop.cartPage.checkout();
    await shop.checkoutPage.fillCustomer(customer);
    await shop.checkoutPage.continue();
    await expect(shop.checkoutPage.itemNames).toHaveCount(2);

    test.fail(true, "BUG-02: item total is shown as $57.980000000000004");
    await expect(shop.checkoutPage.subtotal).toHaveText(`Item total: ${orderTotals(order).subtotal}`);
  });

  test("BUG-03: cart is not passed on to the next user", async ({ shop }) => {
    await shop.inventoryPage.addToCart(products.backpack.name);
    await expect(shop.header.cartBadge).toHaveText("1");
    await shop.header.logout();
    await shop.loginPage.login(users.problem, PASSWORD);
    await expect(shop.header.title).toHaveText("Products");

    test.fail(true, "BUG-03: the cart survives logout and is shown to another user");
    await expect(shop.header.cartBadge).toHaveCount(0);
  });

  test("BUG-04: problem_user can fill in the last name", async ({ app }) => {
    await app.loginPage.login(users.problem, PASSWORD);
    await app.header.openCart();
    await app.cartPage.checkout();
    await app.checkoutPage.fillCustomer(customer);

    test.fail(true, "BUG-04: the last name is written into the First Name field");
    await expect(app.checkoutPage.lastName).toHaveValue(customer.lastName);
  });
});

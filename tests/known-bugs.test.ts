import { customer } from "../data/customer";
import { orderTotals, products } from "../data/products";
import { PASSWORD, users } from "../data/users";
import { test } from "../fixtures/app.fixture";

// When a bug is fixed, its test turns red: remove test.fail() then.
// Keep test.fail() right before the last check, otherwise it hides other failures.
test.describe("Known bugs", () => {
  test("BUG-01: checkout is not available for an empty cart", async ({ shop }) => {
    await shop.header.openCart();
    await shop.cartPage.verifyOpened();

    test.fail(true, "BUG-01: an order can be placed with an empty cart");
    await shop.cartPage.verifyCheckoutUnavailable();
  });

  test("BUG-02: item total is shown with two decimals", async ({ shop }) => {
    const order = [products.fleeceJacket, products.onesie];
    for (const product of order) await shop.inventoryPage.addToCart(product.name);
    await shop.header.openCart();
    await shop.cartPage.checkout();
    await shop.checkoutPage.fillCustomer(customer);
    await shop.checkoutPage.continue();
    await shop.checkoutPage.verifyProducts(order.map((product) => product.name));

    test.fail(true, "BUG-02: item total is shown as $57.980000000000004");
    await shop.checkoutPage.verifySubtotal(orderTotals(order).subtotal);
  });

  test("BUG-03: cart is not passed on to the next user", async ({ shop }) => {
    await shop.inventoryPage.addToCart(products.backpack.name);
    await shop.header.verifyCartCount(1);
    await shop.header.logout();
    await shop.loginPage.login(users.problem, PASSWORD);
    await shop.inventoryPage.verifyOpened();

    test.fail(true, "BUG-03: the cart survives logout and is shown to another user");
    await shop.header.verifyCartEmpty();
  });

  test("BUG-04: problem_user can fill in the last name", async ({ app }) => {
    await app.loginPage.login(users.problem, PASSWORD);
    await app.header.openCart();
    await app.cartPage.checkout();
    await app.checkoutPage.fillCustomer(customer);

    test.fail(true, "BUG-04: the last name is written into the First Name field");
    await app.checkoutPage.verifyLastName(customer.lastName);
  });
});

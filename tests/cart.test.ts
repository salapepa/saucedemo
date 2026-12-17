import { products } from "../data/products";
import { test } from "../fixtures/app.fixture";

test("user adds two products and removes one", { tag: "@smoke" }, async ({ shop }) => {
  await shop.inventoryPage.addToCart(products.backpack.name);
  await shop.inventoryPage.addToCart(products.bikeLight.name);
  await shop.header.verifyCartCount(2);

  await shop.header.openCart();
  await shop.cartPage.verifyProducts([products.backpack.name, products.bikeLight.name]);

  await shop.cartPage.remove(products.bikeLight.name);

  await shop.cartPage.verifyProducts([products.backpack.name]);
  await shop.header.verifyCartCount(1);
});

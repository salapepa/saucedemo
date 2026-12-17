import { products } from "../data/products";
import { expect, test } from "../fixtures/app.fixture";

test("user adds two products and removes one", { tag: "@smoke" }, async ({ shop }) => {
  await shop.inventoryPage.addToCart(products.backpack.name);
  await shop.inventoryPage.addToCart(products.bikeLight.name);
  await expect(shop.header.cartBadge).toHaveText("2");

  await shop.header.openCart();
  await expect(shop.cartPage.itemNames).toHaveText([products.backpack.name, products.bikeLight.name]);

  await shop.cartPage.remove(products.bikeLight.name);

  await expect(shop.cartPage.itemNames).toHaveText([products.backpack.name]);
  await expect(shop.header.cartBadge).toHaveText("1");
});

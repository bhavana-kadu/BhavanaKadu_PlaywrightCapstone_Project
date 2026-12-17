import { test, expect } from '../fixtures/index';


test.describe('Cart Tests', () => {

  test('TC_1 - show products page', async ({ cartPage }) => {
    await expect(cartPage.page.getByRole('heading', { name: 'All Products' })).toBeVisible();
  });

  test('TC_2 - add product to cart', async ({ cartPage }) => {
    await cartPage.addProductToCart(0);
    await cartPage.continueShopping();
    await cartPage.viewCart();

    const count = await cartPage.getCartProductCount();
    expect(count).toBe(1);
  });

  test('TC_3 - add multiple products to cart', async ({ cartPage }) => {
    await cartPage.addProductToCart(0);
    await cartPage.continueShopping();
    await cartPage.addProductToCart(1);
    await cartPage.continueShopping();
    await cartPage.viewCart();

    const count = await cartPage.getCartProductCount();
    expect(count).toBe(2);
  });

  test('TC_4 - remove product from cart', async ({ cartPage }) => {
    await cartPage.addProductToCart(0);
    await cartPage.continueShopping();
    await cartPage.viewCart();

    expect(await cartPage.getCartProductCount()).toBe(1);

    await cartPage.removeProduct(0);
    await expect(cartPage.emptyCartMessage()).toBeVisible({ timeout: 5000 });
  });

});

import { test, expect } from '../fixtures/index';
import { validUser, paymentDetails } from '../testdata/users';
import { LoginPage } from '../pages/LoginPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';


test.describe('Checkout Tests', () => {
  test.setTimeout(60000);

  test('TC_1 - complete checkout flow', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    await loginPage.goto();
    await loginPage.login(validUser.email, validUser.password);

    await cartPage.goto();
    await cartPage.addProductToCart(0);
    await cartPage.continueShopping();
    await cartPage.viewCart();

    await checkoutPage.proceedToCheckout();
    await expect(checkoutPage.deliveryAddress()).toBeVisible();
    await expect(checkoutPage.billingAddress()).toBeVisible();

    await checkoutPage.placeOrder('Please deliver between 9 AM and 5 PM');
    await checkoutPage.fillPayment(paymentDetails);

    await expect(checkoutPage.orderConfirmation()).toBeVisible();
  });

  test('TC_2 - checkout displays correct address sections', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    await loginPage.goto();
    await loginPage.login(validUser.email, validUser.password);

    await cartPage.goto();
    await cartPage.addProductToCart(0);
    await cartPage.continueShopping();
    await cartPage.viewCart();

    await checkoutPage.proceedToCheckout();
    await expect(checkoutPage.deliveryAddress()).toBeVisible();
    await expect(checkoutPage.billingAddress()).toBeVisible();
    await expect(checkoutPage.commentTextarea()).toBeVisible();
    await expect(checkoutPage.placeOrderBtn()).toBeVisible();
  });

  test('TC_3 - checkout with multiple products', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    await loginPage.goto();
    await loginPage.login(validUser.email, validUser.password);

    await cartPage.goto();
    await cartPage.addProductToCart(0);
    await cartPage.continueShopping();
    await cartPage.addProductToCart(1);
    await cartPage.continueShopping();
    await cartPage.viewCart();

    expect(await cartPage.getCartProductCount()).toBe(2);

    await checkoutPage.proceedToCheckout();
    await checkoutPage.placeOrder();
    await checkoutPage.fillPayment(paymentDetails);

    await expect(checkoutPage.orderConfirmation()).toBeVisible();
  });

});

import { test, expect } from '../fixtures/index';
import { validUser, paymentDetails } from '../testdata/users';
import { LoginPage } from '../pages/LoginPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';


test.describe('Order Placement Validation Tests', () => {
  test.setTimeout(60000);

  test('TC_1 - verify product details on checkout page', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    await loginPage.goto();
    await loginPage.login(validUser.email, validUser.password);

    await cartPage.goto();
    await cartPage.addProductToCart(0);
    await cartPage.continueShopping();
    await cartPage.viewCart();

    const cartProductName = await cartPage.getProductName(0);

    await checkoutPage.proceedToCheckout();

    expect(await checkoutPage.getOrderItemCount()).toBe(1);
    const orderName = await checkoutPage.getOrderItemName(0);
    expect(orderName).toBe(cartProductName);
  });

  test('TC_2 - verify delivery address contains user name', async ({ page }) => {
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

    const addressText = await checkoutPage.getDeliveryAddressText();
    expect(addressText).toContain('Bhavana');
  });

  test('TC_3 - verify order item count matches cart', async ({ page }) => {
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

    const cartCount = await cartPage.getCartProductCount();

    await checkoutPage.proceedToCheckout();

    expect(await checkoutPage.getOrderItemCount()).toBe(cartCount);
  });

  test('TC_4 - verify order confirmation and continue shopping', async ({ page }) => {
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
    await checkoutPage.placeOrder();
    await checkoutPage.fillPayment(paymentDetails);

    await expect(checkoutPage.orderConfirmation()).toBeVisible();
    await expect(checkoutPage.downloadInvoice()).toBeVisible();
    await expect(checkoutPage.continueBtn()).toBeVisible();

    await checkoutPage.continueBtn().click();
    await expect(page).toHaveURL(/\//);
  });

});

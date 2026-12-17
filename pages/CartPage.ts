import { Page } from '@playwright/test';

export class CartPage {

  constructor(readonly page: Page) {}

  // --- Locators ---

  productsLink     = () => this.page.locator('a[href="/products"]');
  viewCartLink     = () => this.page.locator('.navbar-nav').getByRole('link', { name: 'Cart' });
  cartProducts     = () => this.page.locator('#cart_info_table tbody tr');
  emptyCartMessage = () => this.page.locator('#empty_cart');
  continueShoppingBtn = () => this.page.getByRole('button', { name: 'Continue Shopping' });

  // --- Actions ---

  async goto() {
    await this.page.goto('/products');
  }

  async addProductToCart(productIndex: number) {
    const product = this.page.locator(`.productinfo`).nth(productIndex);
    await product.hover();
    await product.getByText('Add to cart').click();
  }

  async continueShopping() {
    await this.continueShoppingBtn().click();
  }

  async viewCart() {
    await this.viewCartLink().click();
  }

  async removeProduct(productRow: number) {
    await this.cartProducts().nth(productRow).locator('.cart_quantity_delete').click();
  }

  async getCartProductCount() {
    return this.cartProducts().count();
  }

  async getProductName(productRow: number) {
    return this.cartProducts().nth(productRow).locator('.cart_description h4 a').innerText();
  }
}

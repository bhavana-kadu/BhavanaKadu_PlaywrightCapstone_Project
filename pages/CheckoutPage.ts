import { Page } from '@playwright/test';

export class CheckoutPage {

  constructor(readonly page: Page) {}

  // --- Locators ---

  proceedToCheckoutBtn = () => this.page.getByText('Proceed To Checkout');
  deliveryAddress      = () => this.page.locator('#address_delivery');
  billingAddress       = () => this.page.locator('#address_invoice');
  commentTextarea      = () => this.page.locator('textarea[name="message"]');
  placeOrderBtn        = () => this.page.getByText('Place Order', { exact: true });
  orderConfirmation    = () => this.page.getByText('Congratulations! Your order has been confirmed!');

  orderItems       = () => this.page.locator('table tbody tr').filter({ has: this.page.locator('img[alt="Product Image"]') });
  totalAmountRow   = () => this.page.locator('table tbody tr').filter({ hasText: 'Total Amount' });
  continueBtn      = () => this.page.getByRole('link', { name: 'Continue' });
  downloadInvoice  = () => this.page.getByRole('link', { name: 'Download Invoice' });

  nameOnCard    = () => this.page.locator('[data-qa="name-on-card"]');
  cardNumber    = () => this.page.locator('[data-qa="card-number"]');
  cvc           = () => this.page.locator('[data-qa="cvc"]');
  expiryMonth   = () => this.page.locator('[data-qa="expiry-month"]');
  expiryYear    = () => this.page.locator('[data-qa="expiry-year"]');
  payConfirmBtn = () => this.page.getByRole('button', { name: 'Pay and Confirm Order' });

  // --- Actions ---

  async proceedToCheckout() {
    await this.proceedToCheckoutBtn().click();
  }

  async placeOrder(comment?: string) {
    if (comment) {
      await this.commentTextarea().fill(comment);
    }
    await this.placeOrderBtn().click();
  }

  async getOrderItemCount() {
    return this.orderItems().count();
  }

  async getOrderItemName(row: number) {
    return this.orderItems().nth(row).locator('h4 a').innerText();
  }

  async getOrderItemPrice(row: number) {
    return this.orderItems().nth(row).locator('td').nth(2).locator('p').innerText();
  }

  async getOrderItemQuantity(row: number) {
    return this.orderItems().nth(row).locator('td').nth(3).locator('button').innerText();
  }

  async getOrderItemTotal(row: number) {
    return this.orderItems().nth(row).locator('td').nth(4).locator('p').innerText();
  }

  async getTotalAmount() {
    return this.totalAmountRow().locator('p').innerText();
  }

  async getDeliveryAddressText() {
    return this.deliveryAddress().innerText();
  }

  async fillPayment(card: { name: string; number: string; cvc: string; expiryMonth: string; expiryYear: string }) {
    await this.nameOnCard().fill(card.name);
    await this.cardNumber().fill(card.number);
    await this.cvc().fill(card.cvc);
    await this.expiryMonth().fill(card.expiryMonth);
    await this.expiryYear().fill(card.expiryYear);
    await this.payConfirmBtn().click();
  }
}

import { Page } from '@playwright/test';

export class LoginPage {

  constructor(readonly page: Page) {}


  loginEmail    = () => this.page.locator('input[data-qa="login-email"]');
  loginPassword = () => this.page.locator('input[data-qa="login-password"]');
  loginButton   = () => this.page.locator('button[data-qa="login-button"]');

  async goto() {
    await this.page.goto('/login');
  }

  async login(email: string, password: string) {
    await this.loginEmail().fill(email);
    await this.loginPassword().fill(password);
    await this.loginButton().click();
  }
  
}

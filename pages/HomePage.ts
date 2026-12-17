import { Page } from '@playwright/test';


export class HomePage {

  constructor(private page: Page) {}


  // Logged in as Username
  loggedInUser = () => this.page.locator('li:has-text("Logged in as")');

  // Logout link 
  logoutLink   = () => this.page.locator('a[href="/logout"]');

  // Sign up page
  signUpLink   = () => this.page.locator('h2:has-text("Enter Account Information")');

  // Account created page 
  accountCreatedLink   = () => this.page.locator('h2:has-text("Account Created!")');

  // contact us page
  contactUsLink   = () => this.page.locator('h2:has-text("Contact Us")');
  

  // home page
  async goto() {
    await this.page.goto('/');
  }

  async isLoggedIn(): Promise<boolean> {
    return this.loggedInUser().isVisible();
  }

  // Logout link click
  async logout() {
    await this.logoutLink().click();
  }
}

import { Page } from '@playwright/test';

export class ContactUsPage {

  constructor(readonly page: Page) {}

  contactName    = () => this.page.locator('input[data-qa="name"]');
  contactEmail = () => this.page.locator('input[data-qa="email"]');
  contactSubject   = () => this.page.locator('input[data-qa="subject"]');
  contactMessage   = () => this.page.locator('textarea[data-qa="message"]');
  contactSubmit   = () => this.page.locator('input[data-qa="submit-button"]');


  async goto() {
    await this.page.goto('/contact_us'); 
  }

  async contactFormSubmit(name:string, email: string, subject: string, message: string) {
    await this.contactName().fill(name);
    await this.contactEmail().fill(email);
    await this.contactSubject().fill(subject);
    await this.contactMessage().fill(message);
    this.page.on('dialog', dialog => dialog.accept());
    await this.contactSubmit().click();
  }
  
}

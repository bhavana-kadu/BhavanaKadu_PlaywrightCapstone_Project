import { test, expect } from '../fixtures/index';
import { contactUser } from '../testdata/users';


test.describe('Contact Tests', () => {
  // TC_01: Check login page loads
  test('TC_1 - show contactUs page', async ({ contactusPage }) => {
    await contactusPage.page.goto('/contact_us');
  });

  // TC_02: Login with valid credentials
  test('TC_2 - submit contact us form', async ({ contactusPage }) => {   
    await contactusPage.contactFormSubmit(contactUser.name, contactUser.email, contactUser.subject, contactUser.message);
    await contactusPage.page.locator('div:has-text("Success! Your details have been submitted successfully.")');
  });

});
import { test, expect } from '../fixtures/index';
import { newUser } from '../testdata/users';

const uniqueEmail = `test_${Date.now()}@test.com`;

test.describe('Register Tests', () => {
  // TC_01: Check that the login page loads correctly
  test('TC_1 - show register page', async ({ registerPage }) => {
    // loginPage fixture already navigated to /login for us
    await expect(registerPage.page.getByRole('heading', { name: 'Login to your account' })).toBeVisible();
    await expect(registerPage.page.getByRole('heading', { name: 'New User Signup!' })).toBeVisible();
  });

  // TC_02: Login with valid credentials
  test('TC_2 - signup successfully', async ({ registerPage, homePage }) => {
    await registerPage.signup(newUser.name, uniqueEmail);

    await expect(homePage.signUpLink()).toBeVisible();
  });

  test('TC_3 - create account', async ({ registerPage, homePage }) => {
    await registerPage.signup(newUser.name, uniqueEmail);
    await registerPage.createAccount(newUser.password, Number(newUser.days),Number(newUser.months), Number(newUser.years), newUser.firstName,
      newUser.lastName, newUser.company, newUser.address,
      newUser.address2, newUser.country, newUser.state, newUser.city, newUser.zipcode, newUser.mobile);

    await expect(homePage.accountCreatedLink()).toBeVisible();
    await expect(registerPage.page).toHaveURL(/account_created/);
  });

});
import { test, expect } from '../fixtures/index';
import { validUser, invalidUser } from '../testdata/users';


test.describe('Login Tests', () => {
  // TC_01: Check login page loads
  test('TC_1 - show login page', async ({ loginPage }) => {
    await expect(loginPage.page.getByRole('heading', { name: 'Login to your account' })).toBeVisible();
    await expect(loginPage.page.getByRole('heading', { name: 'New User Signup!' })).toBeVisible();
  });

  // TC_02: Login with valid credentials
  test('TC_2 - login successfully with valid credentials', async ({ loginPage, homePage }) => {
    await loginPage.login(validUser.email, validUser.password);
    await expect(homePage.loggedInUser()).toBeVisible();
  });

  // TC_03: Logout should redirect to /login
  test('TC_3 - logout and redirect to login page', async ({ loginPage, homePage }) => {
    await loginPage.login(validUser.email, validUser.password);
    await expect(homePage.loggedInUser()).toBeVisible();
    await homePage.logout();
    await expect(loginPage.page).toHaveURL(/\/login/);
  });

});
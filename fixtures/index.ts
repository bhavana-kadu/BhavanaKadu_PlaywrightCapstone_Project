import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { RegisterPage }  from '../pages/RegisterPage';
import { ContactUsPage }  from '../pages/ContactUsPage';
import { HomePage }  from '../pages/HomePage';
import { CartPage }  from '../pages/CartPage';
import { ProductSearchPage }  from '../pages/ProductSearchPage';
import { CheckoutPage }  from '../pages/CheckoutPage';


type Fixtures = {
  loginPage: LoginPage;
  registerPage:  RegisterPage;
  contactusPage: ContactUsPage;
  homePage:  HomePage;
  cartPage:  CartPage;
  productSearchPage: ProductSearchPage;
  checkoutPage: CheckoutPage;
};

// Extend the base `test` object with our custom fixtures
export const test = base.extend<Fixtures>({

  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto(); 
    await use(loginPage);   
  },

  registerPage: async ({ page }, use) => {
    const registerPage = new RegisterPage(page);
    await registerPage.goto(); 
    await use(registerPage);   
  },

  contactusPage: async ({ page }, use) => {
    const contactusPage = new ContactUsPage(page);
    await contactusPage.goto();
    await use(contactusPage);  
  },

  homePage: async ({ page }, use) => {
    const homePage = new HomePage(page);
    await use(homePage);
  },

  cartPage: async ({ page }, use) => {
    const cartPage = new CartPage(page);
    await cartPage.goto();
    await use(cartPage);
  },

  productSearchPage: async ({ page }, use) => {
    const productSearchPage = new ProductSearchPage(page);
    await productSearchPage.goto();
    await use(productSearchPage);
  },

  checkoutPage: async ({ page }, use) => {
    const checkoutPage = new CheckoutPage(page);
    await use(checkoutPage);
  },

});

export { expect } from '@playwright/test';

import { Page } from '@playwright/test';

export class RegisterPage {
 
  constructor(readonly page: Page) {}

  signupName    = () => this.page.locator('input[data-qa="signup-name"]');
  signupEmail   = () => this.page.locator('input[data-qa="signup-email"]');
  signupButton  = () => this.page.locator('button[data-qa="signup-button"]');
  signupTitle    = () => this.page.getByRole('radio', { name: 'Mrs.' });
  signupPassword    = () => this.page.locator('input[data-qa="password"]');
  signupDays    = () => this.page.locator('select[data-qa="days"]');
  signupMonths    = () => this.page.locator('select[data-qa="months"]');
  signupYears    = () => this.page.locator('select[data-qa="years"]');
  signupNewsletter    = () => this.page.locator('input[name="newsletter"]');
  signupOffers    = () => this.page.locator('input[name="optin"]');
  signupFirstName    = () => this.page.locator('input[data-qa="first_name"]');
  signupLastName    = () => this.page.locator('input[data-qa="last_name"]');
  signupCompany    = () => this.page.locator('input[data-qa="company"]');
  signupAdderss    = () => this.page.locator('input[data-qa="address"]');
  signupAdderss2    = () => this.page.locator('input[data-qa="address2"]');
  signupCountry    = () => this.page.locator('select[data-qa="country"]');
  signupState    = () => this.page.locator('input[data-qa="state"]');
  signupCity    = () => this.page.locator('input[data-qa="city"]');
  signupZipcode    = () => this.page.locator('input[data-qa="zipcode"]');
  signupMobile    = () => this.page.locator('input[data-qa="mobile_number"]');
  signupCreateAccount    = () => this.page.locator('button[data-qa="create-account"]');

  async goto() {
    await this.page.goto('/login');
  }

  async signup(name: string, email: string) {
    await this.signupName().fill(name);
    await this.signupEmail().fill(email);
    await this.signupButton().click();
  }

  async createAccount( 
    password: string,
    days: number,
    months: number,
    years: number,
    firstName: string,
    lastName: string,
    company: string,
    address: string,
    address2: string,
    country: string,
    state: string,
    city: string,
    zipcode: string | number,
    mobile: string | number
  ) {
      await this.signupPassword().fill(password);      

      await this.signupDays().selectOption(days.toString());
      await this.signupMonths().selectOption(months.toString());
      await this.signupYears().selectOption(years.toString());

      await this.signupNewsletter().check();
      await this.signupOffers().check();

      await this.signupFirstName().fill(firstName);
      await this.signupLastName().fill(lastName);
      await this.signupCompany().fill(company);

      await this.signupAdderss().fill(address);
      await this.signupAdderss2().fill(address2);

      await this.signupCountry().selectOption(country);

      await this.signupState().fill(state);
      await this.signupCity().fill(city);

      await this.signupZipcode().fill(zipcode.toString());
      await this.signupMobile().fill(mobile.toString());

      await this.signupCreateAccount().click();
    }
}

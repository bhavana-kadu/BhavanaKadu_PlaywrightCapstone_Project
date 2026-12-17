import { Page } from '@playwright/test';

export class ProductSearchPage {

  constructor(readonly page: Page) {}

  // --- Locators ---

  searchInput       = () => this.page.getByPlaceholder('Search Product');
  searchButton      = () => this.page.locator('#submit_search');
  searchedHeading   = () => this.page.getByRole('heading', { name: 'Searched Products' });
  productNames      = () => this.page.locator('.productinfo p');

  // --- Actions ---

  async goto() {
    await this.page.goto('/products');
  }

  async searchProduct(term: string) {
    await this.searchInput().fill(term);
    await this.searchButton().click();
  }

  async getProductNames(): Promise<string[]> {
    return this.productNames().allTextContents();
  }
}

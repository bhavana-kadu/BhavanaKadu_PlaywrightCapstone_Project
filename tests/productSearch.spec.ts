import { test, expect } from '../fixtures/index';


test.describe('Product Search Tests', () => {

  test('TC_1 - verify search input is visible', async ({ productSearchPage }) => {
    await expect(productSearchPage.searchInput()).toBeVisible();
  });

  test('TC_2 - search for a product and verify results', async ({ productSearchPage }) => {
    await productSearchPage.searchProduct('Jeans');
    await expect(productSearchPage.searchedHeading()).toBeVisible();

    const names = await productSearchPage.getProductNames();
    expect(names.length).toBeGreaterThan(0);
    for (const name of names) {
      expect(name.toLowerCase()).toContain('jeans');
    }
  });

  test('TC_3 - search for Blue Top and verify results', async ({ productSearchPage }) => {
    await productSearchPage.searchProduct('Blue T op');
    await expect(productSearchPage.searchedHeading()).toBeVisible();

    const names = await productSearchPage.getProductNames();
    expect(names.length).toBeGreaterThan(0);
    for (const name of names) {
      expect(name.toLowerCase()).toContain('blue top');
    }
  });

  test('TC_4 - search with no matching results', async ({ productSearchPage }) => {
    await productSearchPage.searchProduct('xyznonexistentproduct');
    await expect(productSearchPage.searchedHeading()).toBeVisible();

    const names = await productSearchPage.getProductNames();
    expect(names.length).toBe(0);
  });

});

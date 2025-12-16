import { test, expect } from '@playwright/test';
import { handleCookies } from '../../utils/pageUtils';
import { ProductsPage } from '../../pages/ProductsPage';
import { ProductDetailsPage } from '../../pages/ProductDetailsPage';

test.describe('Product Discovery', () => {
  let productsPage: ProductsPage;
  let productDetailsPage: ProductDetailsPage;

  test.beforeEach(async ({ page }) => {
    await page.goto('/products');
    await handleCookies(page);
    productsPage = new ProductsPage(page);
    productDetailsPage = new ProductDetailsPage(page);
  });

  test('Path A: Search with results', async ({ page }) => {
    await productsPage.searchProduct('shirt');
    const count = await productsPage.getProductsCount();
    expect(count).toBeGreaterThan(0);

    for (let i = 0; i < count; i++) {
      await productsPage.openProductByIndex(i);
      await productDetailsPage.expectCategoryMatches(/shirt/i);
      await page.goBack();
    }
  });

  test('Path A: Search with no results', async ({}) => {
    await productsPage.searchProduct('electronics');
    await productsPage.expectNoResults();
  });

  test('Path B: Browse Category', async ({}) => {
    await productsPage.browseCategory('Polo');
    await productsPage.openProductByIndex(0);
    await productsPage.expectProductDetailsVisible();
  });
});

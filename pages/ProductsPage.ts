import { Page, Locator, expect } from '@playwright/test';

export class ProductsPage {
  private searchInput: Locator;
  private searchButton: Locator;
  private productCards: Locator;
  private productDetails: Locator;

  constructor(private page: Page) {
    this.searchInput = page.locator('#search_product');
    this.searchButton = page.locator('#submit_search');

    this.productCards = page.locator('.product-image-wrapper');
    this.productDetails = page.locator('.product-information');
  }

  async searchProduct(term: string) {
    await this.searchInput.waitFor({ state: 'visible' });
    await this.searchInput.fill(term);
    await this.searchButton.click();
  }

  async expectNoResults() {
    await expect(this.productCards).toHaveCount(0);
  }

  async getProductsCount(): Promise<number> {
    await expect(this.productCards.first()).toBeVisible({ timeout: 5000 });
    return this.productCards.count();
  }

  async openProductByIndex(index: number) {
    const product = this.productCards.nth(index);
    await product.waitFor({ state: 'visible', timeout: 7000 });
    await expect(product).toBeVisible();
    await product.locator('.choose').click();
  }

  // -- category --

  async browseCategory(category: string) {
    const categoryLink = this.page
      .locator('.brands-name a')
      .filter({ hasText: category });
    await categoryLink.first().waitFor({ state: 'visible', timeout: 5000 });
    await categoryLink.first().click();
  }

  // -- PDP --

  async expectProductDetailsVisible() {
    await expect(this.productDetails).toBeVisible();
  }

  // -- add to cart --
  async addProductToCartByIndex(index: number): Promise<string> {
    const product = this.productCards.nth(index);
    await product.waitFor({ state: 'visible' });

    const name =
      (await product.locator('.overlay-content p').textContent())?.trim() || '';

    await product.locator('.add-to-cart').first().click();

    return name;
  }
}

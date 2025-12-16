import { Page, Locator, expect } from '@playwright/test';

export class ProductDetailsPage {
  private categoryLabel: Locator;

  constructor(private page: Page) {
    this.categoryLabel = page.locator('text=Category:');
  }

  async expectCategoryMatches(pattern: RegExp) {
    const text = await this.categoryLabel.textContent();
    if (!text) {
      throw new Error('Category label not found on product details page');
    }
    const category = text.replace('Category:', '').trim();
    expect(category).toMatch(pattern);
  }
}

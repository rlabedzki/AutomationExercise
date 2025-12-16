import { Page, Locator, expect } from '@playwright/test';

export class CartPage {
  readonly page: Page;
  readonly cartRows: Locator;

  constructor(page: Page) {
    this.page = page;
    this.cartRows = page.locator('#cart_info_table tbody tr');
  }

  async expectProductCount(count: number) {
    await expect(this.cartRows).toHaveCount(count);
  }

  async getProductNameByIndex(index: number): Promise<string> {
    return (
      (await this.cartRows
        .nth(index)
        .locator('.cart_description h4')
        .textContent())?.trim() || ''
    );
  }

  async removeProductByIndex(index: number) {
    await this.cartRows.nth(index).locator('.cart_delete a').click();
  }

  async expectProductRemoved(name: string) {
    await expect(this.page.locator('body')).not.toContainText(name);
  }
}

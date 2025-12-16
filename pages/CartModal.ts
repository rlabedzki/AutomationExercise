import { Page, Locator, expect } from '@playwright/test';

export class CartModal {
  readonly page: Page;
  readonly modal: Locator;

  constructor(page: Page) {
    this.page = page;
    this.modal = page.locator('.modal-dialog.modal-confirm');
  }

  async waitForVisible() {
    await expect(this.modal).toBeVisible({ timeout: 7000 });
  }

  async continueShopping() {
    await this.page.getByRole('button', { name: /continue shopping/i }).click();
  }

  async goToCart() {
    await this.modal.locator('a[href="/view_cart"]').click();
  }
}

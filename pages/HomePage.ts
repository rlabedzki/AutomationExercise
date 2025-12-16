import { Page, expect, Locator } from '@playwright/test';

export class HomePage {
  private loginLink: Locator;
  private logoutLink: Locator;
  private loggedInText: (name: string) => Locator;

  constructor(private page: Page) {
    this.loginLink = page.locator('a[href="/login"]');
    this.logoutLink = page.locator('a[href="/logout"]');
    this.loggedInText = (name: string) => page.getByText(`Logged in as ${name}`);
  }

  async expectLoggedIn(name?: string) {
    await expect(this.logoutLink).toBeVisible();
    await expect(this.loginLink).toHaveCount(0);

    if (name) {
      await expect(this.loggedInText(name)).toBeVisible();
    }
  }

  async expectNotLoggedIn() {
    await expect(this.loginLink).toBeVisible();
    await expect(this.logoutLink).toHaveCount(0);
  }

  async logout() {
    await this.logoutLink.click();
  }
}